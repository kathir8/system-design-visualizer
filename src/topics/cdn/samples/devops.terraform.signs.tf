# Global Accelerator gives you fixed addresses that many places of Amazon share. The network leads users to a near one.
variable "edges" {
  type        = map(string)
  description = "For each region, the ARN of the load balancer in front of your edge servers"
}

# It has the same addresses for every user in the world.
resource "aws_globalaccelerator_accelerator" "news" {
  name    = "news"
  enabled = true
}

resource "aws_globalaccelerator_listener" "web" {
  accelerator_arn = aws_globalaccelerator_accelerator.news.arn
  protocol        = "TCP"

  port_range {
    from_port = 80
    to_port   = 80
  }
}

# One group for each region. When a region is not healthy, new users are led to the next one.
resource "aws_globalaccelerator_endpoint_group" "edge" {
  for_each              = var.edges
  listener_arn          = aws_globalaccelerator_listener.web.arn
  endpoint_group_region = each.key

  endpoint_configuration {
    endpoint_id = each.value
  }
}
