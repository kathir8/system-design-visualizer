# Route 53 is the DNS of Amazon. It gives every user the address of the edge server with the fastest way.
variable "zone_id" {
  type = string
}

locals {
  edges = {
    "ap-south-1" = "203.0.113.10" # Mumbai
    "eu-west-2"  = "203.0.113.20" # London
  }
}

resource "aws_route53_health_check" "edge" {
  for_each          = local.edges
  ip_address        = each.value
  port              = 80
  type              = "HTTP"
  resource_path     = "/api/news"
  request_interval  = 10
  failure_threshold = 3
}

resource "aws_route53_record" "news" {
  for_each        = local.edges
  zone_id         = var.zone_id
  name            = "news.example.com"
  type            = "A"
  ttl             = 60 # seconds that phones may remember the address
  records         = [each.value]
  set_identifier  = each.key
  health_check_id = aws_route53_health_check.edge[each.key].id # a stopped server is not named any more

  latency_routing_policy {
    region = each.key
  }
}
