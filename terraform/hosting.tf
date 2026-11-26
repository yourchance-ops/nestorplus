resource "google_storage_bucket" "videos" {
  name                        = "${var.project_id}-videos"
  location                    = local.region
  storage_class               = "STANDARD"
  uniform_bucket_level_access = true
  public_access_prevention    = var.public_videos ? "inherited" : "enforced"

  dynamic "cors" {
    for_each = length(var.video_origins) > 0 ? [var.video_origins] : []

    content {
      origin          = cors.value
      method          = ["GET", "HEAD"]
      response_header = ["Accept-Ranges", "Content-Range", "Content-Type"]
      max_age_seconds = 3600
    }
  }

  depends_on = [google_project_service.required["storage.googleapis.com"]]
}

resource "google_storage_bucket_iam_member" "public_video_read" {
  count = var.public_videos ? 1 : 0

  bucket = google_storage_bucket.videos.name
  role   = "roles/storage.objectViewer"
  member = "allUsers"
}

resource "google_firebase_project" "app" {
  provider = google-beta

  project = var.project_id

  lifecycle {
    prevent_destroy = true
  }

  depends_on = [google_project_service.required["firebase.googleapis.com"]]
}

resource "google_firebase_hosting_site" "app" {
  provider = google-beta

  project = google_firebase_project.app.project
  site_id = local.firebase_site_id

  lifecycle {
    prevent_destroy = true
  }

  depends_on = [google_project_service.required["firebasehosting.googleapis.com"]]
}

resource "google_firebase_hosting_custom_domain" "app" {
  provider = google-beta
  count    = var.firebase_custom_domain == null ? 0 : 1

  project               = var.project_id
  site_id               = google_firebase_hosting_site.app.site_id
  custom_domain         = var.firebase_custom_domain
  wait_dns_verification = false
}
