locals {
  expert_question_hostnames = distinct([
    for origin in local.frontend_origins : lower(split(":", trimprefix(origin, "https://"))[0])
  ])
}

resource "google_recaptcha_enterprise_key" "expert_question" {
  display_name = "Nestor+ expert question form"

  web_settings {
    integration_type = "SCORE"
    allowed_domains  = local.expert_question_hostnames
  }

  depends_on = [google_project_service.required["recaptchaenterprise.googleapis.com"]]
}

resource "google_project_iam_member" "expert_question_recaptcha_agent" {
  project = var.project_id
  role    = "roles/recaptchaenterprise.agent"
  member  = "serviceAccount:${google_service_account.cloud_run["backend"].email}"

  depends_on = [google_project_service.required["recaptchaenterprise.googleapis.com"]]
}
