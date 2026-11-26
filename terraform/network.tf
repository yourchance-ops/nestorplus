resource "google_compute_network" "app" {
  name                    = "nestor-app"
  auto_create_subnetworks = false

  depends_on = [google_project_service.required["compute.googleapis.com"]]
}

resource "google_compute_subnetwork" "app" {
  name          = "nestor-app"
  region        = local.region
  network       = google_compute_network.app.id
  ip_cidr_range = "10.20.0.0/24"
}

resource "google_compute_global_address" "sql" {
  name          = "nestor-sql-private-range"
  purpose       = "VPC_PEERING"
  address_type  = "INTERNAL"
  prefix_length = 24
  network       = google_compute_network.app.id
}

resource "google_service_networking_connection" "sql" {
  network                 = google_compute_network.app.id
  service                 = "servicenetworking.googleapis.com"
  reserved_peering_ranges = [google_compute_global_address.sql.name]

  depends_on = [google_project_service.required["servicenetworking.googleapis.com"]]
}

