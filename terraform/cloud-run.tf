locals {
  frontend_origin = trimsuffix(coalesce(
    var.frontend_origin,
    var.firebase_custom_domain == null ? null : "https://${var.firebase_custom_domain}",
    "https://${local.firebase_site_id}.web.app",
  ), "/")
  frontend_origins = distinct([
    local.frontend_origin,
    "https://${local.firebase_site_id}.web.app",
    "https://${local.firebase_site_id}.firebaseapp.com",
  ])

  cloud_run_services = {
    backend = {
      name          = "nestor-backend"
      min_instances = 1
      cpu_idle      = false
      environment = merge({
        ASPNETCORE_ENVIRONMENT                        = "Production"
        PasswordRecovery__ResetUrl                    = "${local.frontend_origin}/obnoveni-hesla"
        ExpertQuestions__ProjectId                    = var.project_id
        ExpertQuestions__SiteKey                      = google_recaptcha_enterprise_key.expert_question.name
        ExpertQuestions__MinimumScore                 = tostring(var.expert_question_minimum_score)
        ResearchData__Bucket                          = google_storage_bucket.research_data.name
        ForwardedHeaders__CloudRunLoadBalancerAddress = var.cloud_run_domains == null ? "" : google_compute_global_address.cloud_run[0].address
        }, {
        for index, origin in local.frontend_origins : "Cors__AllowedOrigins__${index}" => origin
        }, {
        for index, hostname in local.expert_question_hostnames : "ExpertQuestions__AllowedHostnames__${index}" => hostname
        }, {
        for category, recipient in var.expert_question_recipients : "ExpertQuestions__Recipients__${category}" => recipient
      })
    }
    game = {
      name          = "nestor-game"
      min_instances = 0
      cpu_idle      = true
      environment = {
        ASPNETCORE_ENVIRONMENT = "Production"
      }
    }
    forum = {
      name          = "nestor-forum"
      min_instances = 0
      cpu_idle      = true
      environment = {
        DB_HOST   = google_sql_database_instance.postgres.private_ip_address
        DB_PORT   = "5432"
        DB_NAME   = google_sql_database.app[var.forum_database].name
        DB_USER   = var.forum_db_user
        PGSSLMODE = "require"
      }
    }
  }

  cloud_run_secret_access = {
    for binding in flatten([
      for service, config in var.cloud_run : [
        for secret in setunion(
          [for reference in values(config.secret_env) : reference.secret],
          service == "game" && var.game_db_init_password_secret != null ? [var.game_db_init_password_secret] : [],
          ) : {
          service = service
          secret  = secret
        }
      ]
    ]) : "${binding.service}/${binding.secret}" => binding
  }
}

resource "google_service_account" "cloud_run" {
  for_each = local.cloud_run_services

  account_id   = each.value.name
  display_name = "Nestor+ ${each.key} Cloud Run runtime"

  depends_on = [google_project_service.required["iam.googleapis.com"]]
}

resource "google_secret_manager_secret_iam_member" "cloud_run" {
  for_each = local.cloud_run_secret_access

  secret_id = each.value.secret
  role      = "roles/secretmanager.secretAccessor"
  member    = "serviceAccount:${google_service_account.cloud_run[each.value.service].email}"

  depends_on = [google_project_service.required["secretmanager.googleapis.com"]]
}

resource "google_cloud_run_v2_service" "app" {
  for_each = local.cloud_run_services

  name                 = each.value.name
  location             = local.region
  ingress              = "INGRESS_TRAFFIC_ALL"
  invoker_iam_disabled = true
  deletion_protection  = true

  scaling {
    min_instance_count = each.value.min_instances
    max_instance_count = 1
  }

  template {
    execution_environment            = "EXECUTION_ENVIRONMENT_GEN2"
    service_account                  = google_service_account.cloud_run[each.key].email
    max_instance_request_concurrency = 16

    vpc_access {
      egress = "PRIVATE_RANGES_ONLY"

      network_interfaces {
        network    = google_compute_network.app.name
        subnetwork = google_compute_subnetwork.app.name
      }
    }

    containers {
      image = var.cloud_run[each.key].image

      ports {
        container_port = 8080
      }

      resources {
        limits = {
          cpu    = "1"
          memory = "512Mi"
        }
        cpu_idle = each.value.cpu_idle
      }

      dynamic "env" {
        for_each = each.value.environment

        content {
          name  = env.key
          value = env.value
        }
      }

      dynamic "env" {
        for_each = var.cloud_run[each.key].secret_env

        content {
          name = env.key
          value_source {
            secret_key_ref {
              secret  = env.value.secret
              version = env.value.version
            }
          }
        }
      }
    }
  }

  depends_on = [
    google_project_service.required["run.googleapis.com"],
    google_artifact_registry_repository.app,
    google_project_iam_member.expert_question_recaptcha_agent,
    google_storage_bucket_iam_member.research_data_backend,
    google_service_account_iam_member.research_data_signer,
    google_secret_manager_secret_iam_member.cloud_run,
    google_sql_database.app,
  ]
}
