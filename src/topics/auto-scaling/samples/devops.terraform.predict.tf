# AWS looks at the last days and guesses the next two.
resource "aws_autoscaling_policy" "look_back" {
  name                   = "look-back"
  autoscaling_group_name = "shop"
  policy_type            = "PredictiveScaling"

  predictive_scaling_configuration {
    mode                   = "ForecastAndScale"
    scheduling_buffer_time = 300

    metric_specification {
      target_value = 60

      predefined_metric_pair_specification {
        predefined_metric_type = "ASGCPUUtilization"
      }
    }
  }
}
