locals {
  cloud_run_domains = var.cloud_run_domains == null ? tomap({}) : tomap(var.cloud_run_domains)
}

resource "google_project_service" "certificate_manager" {
  count = var.cloud_run_domains == null ? 0 : 1

  service            = "certificatemanager.googleapis.com"
  disable_on_destroy = false
}

resource "google_certificate_manager_dns_authorization" "cloud_run" {
  for_each = local.cloud_run_domains

  name   = "nestor-${each.key}-${substr(sha256(each.value), 0, 8)}"
  domain = each.value
  type   = "PER_PROJECT_RECORD"

  lifecycle {
    create_before_destroy = true
  }

  depends_on = [google_project_service.certificate_manager]
}

resource "google_certificate_manager_certificate" "cloud_run" {
  for_each = local.cloud_run_domains

  name = google_certificate_manager_dns_authorization.cloud_run[each.key].name
  managed {
    domains            = [each.value]
    dns_authorizations = [google_certificate_manager_dns_authorization.cloud_run[each.key].id]
  }

  lifecycle {
    create_before_destroy = true
  }
}

resource "google_certificate_manager_certificate_map" "cloud_run" {
  count = var.cloud_run_domains == null ? 0 : 1

  name = "nestor-cloud-run"

  depends_on = [google_project_service.certificate_manager]
}

resource "google_certificate_manager_certificate_map_entry" "cloud_run" {
  for_each = local.cloud_run_domains

  name         = google_certificate_manager_certificate.cloud_run[each.key].name
  map          = google_certificate_manager_certificate_map.cloud_run[0].name
  hostname     = each.value
  certificates = [google_certificate_manager_certificate.cloud_run[each.key].id]
}

resource "google_compute_region_network_endpoint_group" "cloud_run" {
  for_each = local.cloud_run_domains

  name                  = "nestor-${each.key}"
  region                = local.region
  network_endpoint_type = "SERVERLESS"

  cloud_run {
    service = google_cloud_run_v2_service.app[each.key].name
  }
}

resource "google_compute_backend_service" "cloud_run" {
  for_each = local.cloud_run_domains

  name                  = "nestor-${each.key}"
  load_balancing_scheme = "EXTERNAL_MANAGED"
  protocol              = "HTTP"

  backend {
    group = google_compute_region_network_endpoint_group.cloud_run[each.key].id
  }
}

resource "google_compute_url_map" "cloud_run" {
  count = var.cloud_run_domains == null ? 0 : 1

  name            = "nestor-cloud-run"
  default_service = google_compute_backend_service.cloud_run["backend"].id

  dynamic "host_rule" {
    for_each = local.cloud_run_domains
    content {
      hosts        = [host_rule.value]
      path_matcher = host_rule.key
    }
  }

  dynamic "path_matcher" {
    for_each = local.cloud_run_domains
    content {
      name            = path_matcher.key
      default_service = google_compute_backend_service.cloud_run[path_matcher.key].id
    }
  }

  lifecycle {
    precondition {
      condition     = !contains(values(local.cloud_run_domains), var.firebase_custom_domain == null ? "" : var.firebase_custom_domain)
      error_message = "The Firebase Hosting domain must differ from the Cloud Run domains."
    }
  }
}

resource "google_compute_global_address" "cloud_run" {
  count = var.cloud_run_domains == null ? 0 : 1

  name       = "nestor-cloud-run"
  ip_version = "IPV4"

  depends_on = [google_project_service.required["compute.googleapis.com"]]
}

resource "google_compute_target_https_proxy" "cloud_run" {
  count = var.cloud_run_domains == null ? 0 : 1

  name            = "nestor-cloud-run"
  url_map         = google_compute_url_map.cloud_run[0].id
  certificate_map = "//certificatemanager.googleapis.com/${google_certificate_manager_certificate_map.cloud_run[0].id}"

  depends_on = [google_certificate_manager_certificate_map_entry.cloud_run]
}

resource "google_compute_global_forwarding_rule" "cloud_run" {
  count = var.cloud_run_domains == null ? 0 : 1

  name                  = "nestor-cloud-run-https"
  load_balancing_scheme = "EXTERNAL_MANAGED"
  ip_address            = google_compute_global_address.cloud_run[0].address
  ip_protocol           = "TCP"
  port_range            = "443"
  target                = google_compute_target_https_proxy.cloud_run[0].id
}
