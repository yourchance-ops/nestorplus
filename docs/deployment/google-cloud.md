# Deploying Nestor+ on Google Cloud

Terraform manages three Cloud Run services in Frankfurt. The backend uses instance-based billing and stays warm for Hangfire. The game and phpBB can go idle, and each service has a service-level maximum of one instance. PostgreSQL stays on the private `db-f1-micro` Cloud SQL instance. Firebase Hosting serves the main SPA, and the dedicated public bucket serves video files.

## Prepare the project

Run these commands from the repository root in PowerShell 7.2 or newer with Terraform 1.7 or newer, gcloud, Docker, Node.js, and the Firebase CLI. Create the local files once, then edit the profile and Terraform variables. Use the state bucket and prefix from the VM configuration if it has already been applied.

```powershell
Copy-Item ./tools/deploy/profile.example.psd1 ./tools/deploy/nestor.local.psd1
Copy-Item ./terraform/terraform.tfvars.example ./terraform/terraform.tfvars
```

The scripts default to `tools/deploy/nestor.local.psd1`. Pass `-ConfigPath` to use another profile. Credentials and saved Terraform plans live under `$env:LOCALAPPDATA/gcp/<project-id>`. Use separate profile and variable files for separate Google Cloud projects. The profile supplies the project ID, Artifact Registry repository ID, and registry location during planning.

```powershell
./tools/deploy/Set-CloudEnvironment.ps1 -Login
./tools/deploy/Invoke-Terraform.ps1 -Action Init
terraform -chdir=terraform state list
firebase.cmd login
```

Select the profile account when signing in to Firebase. In later sessions, use `Set-CloudEnvironment.ps1` without `-Login` to select the profile for manual CLI commands. Each deployment script also loads the supplied profile.

Fill in the image and Secret Manager version references in `terraform.tfvars`. Use the matching bucket, Cloud SQL, and Firebase site resources in the existing state. If any were created separately, import them at the addresses in `hosting.tf` and `database.tf` before planning. If the Docker repository already exists, import it as `google_artifact_registry_repository.app` using its ID `projects/PROJECT_ID/locations/REGION/repositories/REPOSITORY`. If `nestor-game` already exists from the standalone deployment, import its service and runtime identity as `google_cloud_run_v2_service.app["game"]` and `google_service_account.cloud_run["game"]`.

Bootstrap the database and Artifact Registry before the images and secret versions are ready. Pass the bootstrap targets to the plan script, then review and apply the saved plan. This makes the database address, game identity, and Docker repository available for setup.

```powershell
./tools/deploy/Invoke-Terraform.ps1 -Action Plan -Target @(
    'google_project_service.required', 'google_sql_database.app',
    'google_compute_subnetwork.app',
    'google_artifact_registry_repository.app',
    'google_storage_bucket.videos', 'google_storage_bucket_iam_member.public_video_read',
    'google_firebase_hosting_site.app', 'google_service_account.cloud_run'
)
./tools/deploy/Invoke-Terraform.ps1 -Action Apply
```

## Prepare the database, secrets, and images

For a fresh instance with the default database names, sign in as `postgres` using Cloud SQL Studio or `psql` from a host that can reach the VPC. Run [cloud-sql-roles.sql](./cloud-sql-roles.sql) once in the `postgres` database. Then run [cloud-sql-schema-grants.sql](./cloud-sql-schema-grants.sql) separately in `nestor`, `yourchance_game`, and `phpbb`. The logins are `nestor_app`, `hangfire_app`, `yc_app`, and `phpbb`, respectively for the backend, Hangfire, the game, and the forum. Hangfire receives permission to create its own schema in `hangfire`.

Set each login's password using Cloud SQL Users or `gcloud sql users set-password USER --instance=nestor-postgres --prompt-for-password` with the deployment profile selected. Use the same `yc_app` password in the game connection string and the `game-db-password` secret for its initialization job. If you are restoring data, make sure the appropriate login owns the objects it will migrate, and grant existing administrator or operator roles explicit access where needed.

The backend applies its migrations on startup. Initialize the game database before sending it traffic using the `db-init` image and [the job command below](#initialize-the-game-database). Run the job with a service account that can read its database password.

Create the Secret Manager versions referenced by `cloud_run.*.secret_env` in the same project. Terraform grants the service accounts access at the secret level and stores the secret IDs and version numbers. The backend and game connection strings use the Cloud SQL private IP. For example, the game needs a connection string of the following form.

```text
Host=PRIVATE_IP;Port=5432;Database=yourchance_game;Username=yc_app;Password=PASSWORD;SSL Mode=Require;Maximum Pool Size=5
```

Use databases `nestor` and `hangfire` for the two backend connection strings and keep their pools small on the shared instance. Reuse the existing JWT signing secret for a cutover that preserves existing JWTs.

For SMTP, create one Secret Manager secret named `backend-smtp-config` with a JSON object as its value. Enter your provider's hostname, credentials, and verified sender address. Port `587` and STARTTLS (`UseSsl: true`) are the defaults.

```json
{
  "Host": "smtp.example.org",
  "Port": 587,
  "Username": "smtp-user",
  "Password": "",
  "From": "no-reply@nestorplus.cz",
  "UseSsl": true
}
```

Reference the version in `cloud_run.backend.secret_env` with `Smtp__ConfigJson = { secret = "backend-smtp-config", version = "1" }`. When provided, this JSON supplies the complete SMTP configuration. Deploy a backend image that supports `Smtp__ConfigJson` when switching to this secret.

### Expert question form

With SMTP configured, set `expert_question_recipients` in your local `terraform.tfvars`. Use `financni`, `digitalni`, and `socialni` as the keys. Each configured topic routes to one mailbox. Terraform enables the reCAPTCHA Enterprise API, provisions the score-based site key for the frontend hostnames, and grants the backend runtime identity permission to create assessments. `Publish-Hosting.ps1` adds the public site key to the frontend build from the `expert_question_recaptcha_site_key` output.

After releasing the backend and frontend, submit one question as a guest for each configured topic. Check that only the selected mailbox receives it and that Reply points to the guest address. The backend logs successful sends by topic and verification service failures without recording the form content. Use the assessment results in Google Cloud to review the initial score threshold of `0.3` before changing `expert_question_minimum_score`.

### Build and publish images

If the initial bootstrap has already run and the repository is missing, plan with `-Target 'google_artifact_registry_repository.app'`, review the plan, and apply it before pushing. Run `gcloud auth configure-docker europe-west3-docker.pkg.dev` once for the default Artifact Registry host.

Publish only the subprojects you are releasing. The backend and game scripts check Git status from their respective source directories. In a combined checkout, that check covers the whole repository. The scripts generate a tag from the UTC build time and the Git commit, or the local source image ID in the case of phpBB. Pass `-Tag` to use a release tag such as `1.0.0`. The game script publishes both images under the same tag. Each script prints the pushed tag and digest reference. Put the runtime digest references in `terraform.tfvars`.

```powershell
./tools/deploy/Push-BackendImage.ps1
./tools/deploy/Push-GameImages.ps1
docker build --platform linux/amd64 --tag phpbb-local:1.0.0 ./nestor_phpbb
./tools/deploy/Push-ForumImage.ps1 -SourceImage 'phpbb-local:1.0.0'
```

### Initialize the game database

For the first game release and for releases with changed migrations or initial data, run the game init job before deploying the service. After creating the secret versions, review and apply a targeted plan for the Secret Manager IAM grants. This gives the game service account access to `game-db-password` for the job. Set `game_db_init_password_secret` in `terraform.tfvars` to use a different secret ID. The job script reads that ID from Terraform and waits for the job to finish.

```powershell
./tools/deploy/Invoke-Terraform.ps1 -Action Plan -Target 'google_secret_manager_secret_iam_member.cloud_run'
./tools/deploy/Invoke-Terraform.ps1 -Action Apply
```

Run the initializer with the published `game-db-init` image reference and the current numeric password secret version.

```powershell
$initImage = 'europe-west3-docker.pkg.dev/your-project-id/nestor/game-db-init@sha256:REPLACE_WITH_PUSHED_DIGEST'
./tools/deploy/Invoke-GameDbInit.ps1 -Image $initImage -PasswordVersion 1
```

### Forum image and settings

Bring the forum build context separately. The repository ignores `nestor_phpbb/`, including its Dockerfile. Place the installed phpBB distribution in `nestor_phpbb/src/` with its language packs, extensions, and the `nestor` style under `styles/`. The Dockerfile packages this tree with Apache and PostgreSQL support. Apache listens on the Cloud Run `PORT`, with `8080` as the default. The image supplies a runtime `config.php` that reads `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER`, and `DB_PASSWORD`. Terraform supplies the database settings and injects the password from Secret Manager. Set `forum_db_user` and `forum_database` if the restored forum uses different names. The default `PGSSLMODE=require` enables TLS through libpq.

The table prefix defaults to `phpbb_`. Supply `DB_TABLE_PREFIX` in the container environment if the restored database uses a different prefix. Initialize or migrate the forum schema using the procedures for the packaged phpBB version before starting the service.

Before moving traffic, turn off attachments for posts and private messages and disable avatars in phpBB's administration panel. The image disables PHP uploads, excludes existing attachment and avatar uploads, and gives Apache writable `cache/` and `store/` directories. Archive any files previously uploaded by users before cutover. Configure phpBB's server name and secure cookies for the HTTPS hostname users will visit and verify sign-in after a cold start.

## Prepare the production certificates

Set `firebase_custom_domain` and `cloud_run_domains` in `terraform.tfvars` before planning. The production values are in `terraform.tfvars.example`. Terraform associates `nestorplus.cz` with Firebase Hosting and provisions one global HTTPS load balancer for `api.nestorplus.cz`, `minihra.nestorplus.cz`, and `forum.nestorplus.cz`. The load balancer routes each hostname to its Cloud Run service.

If the Firebase domain is already connected to this Hosting site, import the existing association at `google_firebase_hosting_custom_domain.app[0]` using the ID `projects/PROJECT_ID/sites/SITE_ID/customDomains/nestorplus.cz` before planning. If the domain still serves the old site, follow [Firebase Hosting Advanced Setup](https://firebase.google.com/docs/hosting/custom-domain#advanced_setup) to prepare the certificate before changing its traffic records.

For the Cloud Run hostnames, provision the certificates and shared address first. This stage can run while the application images and secrets are being prepared.

```powershell
./tools/deploy/Invoke-Terraform.ps1 -Action Plan -Target @(
    'google_certificate_manager_certificate.cloud_run', 'google_compute_global_address.cloud_run'
)
./tools/deploy/Invoke-Terraform.ps1 -Action Apply
terraform -chdir=terraform output -json cloud_run_domain_dns
```

Add each `certificate_record` CNAME at the authoritative DNS provider and keep those records for certificate renewal. If the zone restricts certificate authorities with CAA records, allow Google Trust Services (`pki.goog`). The CNAMEs allow Google to issue the certificates while the traffic records still point to the old deployment. Check Certificate Manager and proceed when all three certificates are `ACTIVE`. [Google-managed certificates with DNS authorization](https://docs.cloud.google.com/certificate-manager/docs/deploy-google-managed-dns-auth)

## Preview and cut over

If the VM already carries traffic, create and verify the Cloud Run services before removing it. Use the targeted plan below during this stage. For a fresh installation or after moving traffic off the VM, use a full plan. Review the plan before applying it and confirm the existing Cloud SQL instance, video bucket, and Firebase site are kept. The full migration plan removes the VM, address, snapshot schedule, and VM firewall rules. Terraform releases the boot disk from management and leaves it available for rollback. Review and remove the retained disk separately once the migration is accepted.

```powershell
./tools/deploy/Invoke-Terraform.ps1 -Action Plan -Target @(
    'google_cloud_run_v2_service.app', 'google_compute_global_forwarding_rule.cloud_run',
    'google_firebase_hosting_custom_domain.app', 'google_storage_bucket_iam_member.public_video_read'
)
./tools/deploy/Invoke-Terraform.ps1 -Action Apply
terraform -chdir=terraform output cloud_run_urls
```

Omit `-Target` for a full plan. The apply script uses the saved plan for the selected project. After applying, confirm in Cloud Run that the intended image revision is ready and has 100% of traffic. Open the game and forum at their public URLs. Verify game initialization, forum sign-in, posting, and the absence of upload and avatar controls. The browser's link to an in-progress game is kept in memory and can be lost when the game scales to zero. Verify the main API using an authenticated request from the intended frontend origin. During a data migration, stop or quiesce writes to the old installation before the final copy and verify the destination before reopening it.

### Connect the production hostnames

The frontend uses `https://api.nestorplus.cz/` as its API base URL. Update integrations that use `https://nestorplus.cz/api` before moving the apex to Firebase Hosting.

```powershell
terraform -chdir=terraform output -json cloud_run_domain_dns
terraform -chdir=terraform output -json firebase_domain_dns
terraform -chdir=terraform output -json public_service_urls
```

1. Test each service at its production hostname against `ipv4_address` before changing traffic records. For example, set `$lbIp` to that address and run `curl.exe --resolve "api.nestorplus.cz:443:$lbIp" -i https://api.nestorplus.cz/user/me`. The API should return `401` without a token. Open the game and forum against the same address and verify their flows.
2. Point the `A` records for `api`, `minihra`, and `forum` to the shared `ipv4_address`. Replace conflicting traffic records for those names, including any `AAAA` records pointing to the old server. Confirm both HTTPS and the intended app at each public hostname.
3. Publish the frontend and test the Firebase `web.app` URL. Finish the `nestorplus.cz` connection using the DNS records shown in Firebase Hosting. Check sign-in and password recovery on the apex after Firebase reports the domain connected. Terraform uses `https://nestorplus.cz` as the backend's frontend origin when `firebase_custom_domain` is set. Set `frontend_origin` only to override that value.

### Publish Firebase Hosting

The default `run.app` URLs remain available for verification. When `cloud_run_domains` is configured, the Hosting build uses the custom hostnames from `public_service_urls`.

Upload referenced videos and WebVTT subtitles to the media bucket using their paths relative to `nestor_frontend/src/assets`. Preserve the exact spelling and case of each path. Serve WebVTT files as `text/vtt` and verify that the videos support ranged requests.

Browsers use CORS to load subtitle tracks and their associated videos. The bucket allows the configured frontend origins by default. If `video_origins` is set, include each frontend origin that serves pages with hosted subtitles.

The Hosting script reads the service URLs, bucket URL, and site ID from Terraform. It builds the frontend and publishes `dist` to the live Firebase site selected by the profile.

```powershell
./tools/deploy/Publish-Hosting.ps1
```

Hard-refresh the live site and check the affected flow. For routing, API, or media changes, check a deep SPA route, sign-in and refresh, video playback and seeking, and the game and forum links. After moving traffic, review the full Terraform plan and apply the VM cleanup when ready.

### Publish research files

Terraform creates `gs://nestorplus-vav` in Frankfurt with uniform bucket-level access and enforced public access prevention. The Cloud Run backend identity can list and read objects and sign download URLs through the IAM Service Account Credentials API using its Google-managed credentials. Deploy the backend revision with `ResearchData__Bucket` set by Terraform before publishing the frontend that uses it.

Only Nestor+ accounts assigned the `ResearchData` Identity role can list files and request download links. The backend creates the role when it applies its migrations at startup. To grant access, run the following in the Nestor+ application database in Cloud SQL with the exact registered username.

```sql
INSERT INTO "AspNetUserRoles" ("UserId", "RoleId")
SELECT u."Id", r."Id"
FROM "AspNetUsers" AS u
CROSS JOIN "AspNetRoles" AS r
WHERE u."UserName" = 'EXACT_USERNAME'
  AND r."Name" = 'ResearchData'
ON CONFLICT ("UserId", "RoleId") DO NOTHING;
```

The backend checks membership on every research request. Removing the matching row from `AspNetUserRoles` revokes access on the next request. Previously issued links remain usable until they expire after five minutes. Upload files approved for users with the role, and set `Cache-Control` so browsers and intermediary caches do not retain the download.

```powershell
gcloud storage cp --cache-control='private, no-store' ./research-report.pdf gs://nestorplus-vav/
```

After deployment, follow **Věda a výzkum** under **Výsledky projektu** in the footer while signed out. Check that an account without the role sees an access message. Sign in with an account assigned the role, confirm the page lists the uploaded file, and select **Stáhnout**. Check that the direct unsigned Cloud Storage URL denies anonymous access.
