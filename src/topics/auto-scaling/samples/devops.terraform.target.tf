# The group "shop" is made in "More tables".
resource "aws_autoscaling_policy" "keep_the_same" {
  name                   = "keep-the-same"
  autoscaling_group_name = "shop"
  policy_type            = "TargetTrackingScaling"

  target_tracking_configuration {
    target_value = 60

    predefined_metric_specification {
      predefined_metric_type = "ASGAverageCPUUtilization"
    }
  }
}
