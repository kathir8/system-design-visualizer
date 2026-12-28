# Google Cloud Run starts a copy only when a request comes.
resource "google_cloud_run_v2_service" "reports" {
  name     = "reports"
  location = "asia-south1"

  template {
    scaling {
      min_instance_count = 0
      max_instance_count = 1
    }

    containers {
      image = "asia-south1-docker.pkg.dev/my-project/shop/reports:1.0"
    }
  }
}
