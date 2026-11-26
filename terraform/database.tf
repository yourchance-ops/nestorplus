resource "google_sql_database_instance" "postgres" {
  name                = "nestor-postgres"
  region              = local.region
  database_version    = var.postgres_version
  deletion_protection = true

  settings {
    edition                     = "ENTERPRISE"
    tier                        = "db-f1-micro"
    availability_type           = "ZONAL"
    disk_type                   = "PD_SSD"
    disk_size                   = 10
    disk_autoresize             = true
    disk_autoresize_limit       = 30
    deletion_protection_enabled = true

    location_preference {
      zone = local.zone
    }

    ip_configuration {
      ipv4_enabled       = false
      private_network    = google_compute_network.app.id
      allocated_ip_range = google_compute_global_address.sql.name
      ssl_mode           = "ENCRYPTED_ONLY"
    }

    backup_configuration {
      enabled                        = true
      start_time                     = "02:00"
      location                       = local.region
      point_in_time_recovery_enabled = var.enable_pitr
      transaction_log_retention_days = var.enable_pitr ? 7 : null

      backup_retention_settings {
        retained_backups = 14
        retention_unit   = "COUNT"
      }
    }
  }

  lifecycle {
    ignore_changes = [settings[0].disk_size]
  }

  depends_on = [
    google_project_service.required["sqladmin.googleapis.com"],
    google_service_networking_connection.sql,
  ]
}

resource "google_sql_database" "app" {
  for_each = var.database_names

  name            = each.value
  instance        = google_sql_database_instance.postgres.name
  deletion_policy = "ABANDON"
}
