resource "google_storage_bucket" "research_data" {
  name                        = "nestorplus-vav"
  location                    = local.region
  storage_class               = "STANDARD"
  uniform_bucket_level_access = true
  public_access_prevention    = "enforced"

  depends_on = [google_project_service.required["storage.googleapis.com"]]
}

resource "google_storage_bucket_iam_member" "research_data_backend" {
  bucket = google_storage_bucket.research_data.name
  role   = "roles/storage.objectViewer"
  member = "serviceAccount:${google_service_account.cloud_run["backend"].email}"
}

resource "google_project_iam_custom_role" "research_data_signer" {
  role_id     = "researchDataSigner"
  title       = "Research Data URL Signer"
  permissions = ["iam.serviceAccounts.signBlob"]

  depends_on = [google_project_service.required["iam.googleapis.com"]]
}

resource "google_service_account_iam_member" "research_data_signer" {
  service_account_id = google_service_account.cloud_run["backend"].name
  role               = google_project_iam_custom_role.research_data_signer.name
  member             = "serviceAccount:${google_service_account.cloud_run["backend"].email}"

  depends_on = [google_project_service.required["iamcredentials.googleapis.com"]]
}
