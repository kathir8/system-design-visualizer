# The machines ("nodes") of a Kubernetes cluster at Google.
resource "google_container_node_pool" "rooms" {
  name     = "rooms"
  cluster  = "shop"
  location = "asia-south1-a"

  initial_node_count = 1

  autoscaling {
    min_node_count = 1
    max_node_count = 3
  }

  node_config {
    machine_type = "e2-medium"
  }
}
