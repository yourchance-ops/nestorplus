# Retain the old VM boot disk until the deployment has been verified.
removed {
  from = google_compute_disk.app

  lifecycle {
    destroy = false
  }
}
