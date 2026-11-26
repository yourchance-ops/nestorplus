variable "project_id" {
  description = "ID of the customer's existing Google Cloud project with billing enabled."
  type        = string
}

variable "artifact_repository" {
  description = "Artifact Registry repository ID used by the image publishing scripts."
  type        = string
  default     = "nestor"
}

variable "artifact_registry_location" {
  description = "Artifact Registry location used by the deployment profile. Defaults to the application region."
  type        = string
  default     = null
}

variable "zone" {
  description = "Frankfurt zone for the Cloud SQL instance."
  type        = string
  default     = "europe-west3-a"

  validation {
    condition     = contains(["europe-west3-a", "europe-west3-b", "europe-west3-c"], var.zone)
    error_message = "Choose europe-west3-a, europe-west3-b, or europe-west3-c."
  }
}

variable "database_names" {
  description = "Databases for Nestor+, Hangfire, the game, and the forum."
  type        = set(string)
  default     = ["nestor", "hangfire", "yourchance_game", "phpbb"]
}

variable "postgres_version" {
  description = "Cloud SQL PostgreSQL version in API format, for example POSTGRES_18."
  type        = string
  default     = "POSTGRES_18"
}

variable "enable_pitr" {
  description = "Enable point-in-time recovery. Daily backups are always enabled."
  type        = bool
  default     = true
}

variable "public_videos" {
  description = "Allow anonymous readers to access every object in the dedicated video bucket."
  type        = bool
  default     = true
}

variable "video_origins" {
  description = "Allowed origins for browser requests that require CORS, such as JavaScript fetches. Plain video playback can use the default empty list."
  type        = list(string)
  default     = []
}

variable "firebase_site_id" {
  description = "Optional Firebase Hosting site ID. Defaults to the Google Cloud project ID."
  type        = string
  default     = null
}

variable "frontend_origin" {
  description = "Optional frontend HTTPS origin override for CORS and password-reset links. Defaults to the configured Hosting domain."
  type        = string
  default     = null

  validation {
    condition     = var.frontend_origin == null || can(regex("^https://[^/?#]+/?$", var.frontend_origin))
    error_message = "Use an HTTPS origin without a path, query, or fragment."
  }
}

variable "firebase_custom_domain" {
  description = "Optional public hostname for the Firebase Hosting site."
  type        = string
  default     = null

  validation {
    condition     = var.firebase_custom_domain == null || can(regex("^[a-z0-9]([a-z0-9-]*[a-z0-9])?(\\.[a-z0-9]([a-z0-9-]*[a-z0-9])?)+$", var.firebase_custom_domain))
    error_message = "Use a lowercase hostname without a scheme, port, path, or trailing dot."
  }
}

variable "cloud_run_domains" {
  description = "Optional public hostnames for the Cloud Run services, served by a shared HTTPS load balancer."
  type = object({
    backend = string
    game    = string
    forum   = string
  })
  default = null

  validation {
    condition = var.cloud_run_domains == null ? true : (
      length(distinct(values(var.cloud_run_domains))) == 3 && alltrue([
        for hostname in values(var.cloud_run_domains) : can(regex("^[a-z0-9]([a-z0-9-]*[a-z0-9])?(\\.[a-z0-9]([a-z0-9-]*[a-z0-9])?)+$", hostname))
      ])
    )
    error_message = "Use three distinct lowercase hostnames without schemes, ports, paths, or trailing dots."
  }
}

variable "expert_question_recipients" {
  description = "Server-side mailbox addresses for the expert question form, keyed by topic. Topics without a configured address are unavailable."
  type        = map(string)
  default     = {}

  validation {
    condition = alltrue([
      for category, recipient in var.expert_question_recipients :
      contains(["financni", "digitalni", "socialni"], category) && can(regex("^[^@\\s]+@[^@\\s]+$", recipient))
    ])
    error_message = "Use financni, digitalni, or socialni as keys and a single mailbox address as each value."
  }
}

variable "expert_question_minimum_score" {
  description = "Minimum reCAPTCHA score required to send an expert question."
  type        = number
  default     = 0.3

  validation {
    condition     = var.expert_question_minimum_score >= 0 && var.expert_question_minimum_score <= 1
    error_message = "Use a score between 0 and 1."
  }
}

variable "forum_database" {
  description = "Name of the PostgreSQL database used by phpBB. It must be in database_names."
  type        = string
  default     = "phpbb"
}

variable "forum_db_user" {
  description = "Existing PostgreSQL login used by phpBB."
  type        = string
  default     = "phpbb"
}

variable "game_db_init_password_secret" {
  description = "Existing Secret Manager ID for the game init job password. Set to null to manage the job's secret access separately."
  type        = string
  default     = "game-db-password"

  validation {
    condition     = var.game_db_init_password_secret == null || can(regex("^[A-Za-z0-9_-]+$", var.game_db_init_password_secret))
    error_message = "Use a Secret Manager secret ID from this project."
  }
}

variable "cloud_run" {
  description = "Images and existing Secret Manager secret versions for the three Cloud Run services."
  type = map(object({
    image = string
    secret_env = map(object({
      secret  = string
      version = string
    }))
  }))

  validation {
    condition = try(
      toset(keys(var.cloud_run)) == toset(["backend", "game", "forum"]) && alltrue([
        for service, names in {
          backend = ["ConnectionStrings__DefaultConnection", "ConnectionStrings__HangfireConnection", "JWT__Secret"]
          game    = ["ConnectionStrings__DefaultConnection"]
          forum   = ["DB_PASSWORD"]
        } : alltrue([for name in names : contains(keys(var.cloud_run[service].secret_env), name)])
      ]),
      false,
    )
    error_message = "Supply the backend, game, and forum configurations with their required database and JWT secret references."
  }

  validation {
    condition = alltrue(flatten([
      for config in values(var.cloud_run) : [
        for reference in values(config.secret_env) :
        can(regex("^[A-Za-z0-9_-]+$", reference.secret)) && can(regex("^[1-9][0-9]*$", reference.version))
      ]
    ]))
    error_message = "Use secret IDs from this project and explicit numeric secret versions."
  }
}
