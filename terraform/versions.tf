terraform {
  required_version = ">= 1.7, < 2.0"

  required_providers {
    google = {
      source  = "hashicorp/google"
      version = "~> 7.24"
    }
    google-beta = {
      source  = "hashicorp/google-beta"
      version = "~> 7.24"
    }
  }

  backend "gcs" {}
}

provider "google" {
  project = var.project_id
  region  = local.region
  zone    = local.zone
}

provider "google-beta" {
  project               = var.project_id
  billing_project       = var.project_id
  user_project_override = true
}
