output "cloud_run_urls" {
  description = "Default Cloud Run HTTPS URLs for the backend, game, and forum."
  value       = { for service, app in google_cloud_run_v2_service.app : service => app.uri }
}

output "public_service_urls" {
  description = "HTTPS URLs used by the frontend for the backend, game, and forum."
  value = {
    for service, app in google_cloud_run_v2_service.app : service => (
      var.cloud_run_domains == null ? app.uri : "https://${local.cloud_run_domains[service]}"
    )
  }
}

output "cloud_run_domain_dns" {
  description = "Cloud Run hostnames and the DNS records for HTTPS certificate authorization and traffic cutover."
  value = {
    for service, authorization in google_certificate_manager_dns_authorization.cloud_run : authorization.domain => {
      certificate_record = one(authorization.dns_resource_record)
      ipv4_address       = google_compute_global_address.cloud_run[0].address
    }
  }
}

output "cloud_run_service_accounts" {
  description = "Runtime identities for the Cloud Run services."
  value       = { for service, account in google_service_account.cloud_run : service => account.email }
}

output "game_db_init_password_secret" {
  description = "Secret Manager ID for the game init job password."
  value       = var.game_db_init_password_secret

  depends_on = [google_secret_manager_secret_iam_member.cloud_run]
}

output "postgres_private_ip" {
  description = "Privátní adresa PostgreSQL dostupná z aplikační sítě VPC."
  value       = google_sql_database_instance.postgres.private_ip_address
}

output "postgres_connection_name" {
  description = "Název instance pro Cloud SQL Auth Proxy."
  value       = google_sql_database_instance.postgres.connection_name
}

output "video_bucket" {
  description = "Adresa bucketu pro nahrávání videí."
  value       = "gs://${google_storage_bucket.videos.name}"
}

output "public_video_base_url" {
  description = "Base HTTPS URL for videos served directly from the public bucket."
  value       = var.public_videos ? "https://storage.googleapis.com/${google_storage_bucket.videos.name}/" : null
}

output "firebase_hosting_url" {
  description = "Výchozí adresa webu Firebase Hosting."
  value       = google_firebase_hosting_site.app.default_url
}

output "firebase_site_id" {
  description = "Firebase Hosting site ID for the Firebase CLI deploy target."
  value       = google_firebase_hosting_site.app.site_id
}

output "expert_question_recaptcha_site_key" {
  description = "Public reCAPTCHA site key used when building the expert question form."
  value       = google_recaptcha_enterprise_key.expert_question.name
}

output "firebase_domain_dns" {
  description = "DNS instructions reported by Firebase Hosting for the custom domain."
  value       = try(google_firebase_hosting_custom_domain.app[0].required_dns_updates, null)
}
