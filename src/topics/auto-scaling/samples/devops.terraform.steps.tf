# The list. The bounds are counted from the threshold 3 below.
resource "aws_autoscaling_policy" "more_at_once" {
  name                   = "more-at-once"
  autoscaling_group_name = "shop"
  policy_type            = "StepScaling"
  adjustment_type        = "ChangeInCapacity"

  # 4 to 8 orders wait: one more server
  step_adjustment {
    metric_interval_lower_bound = 0
    metric_interval_upper_bound = 6
    scaling_adjustment          = 1
  }

  # 9 or more (3 + 6) wait: three more servers
  step_adjustment {
    metric_interval_lower_bound = 6
    scaling_adjustment          = 3
  }
}

# Look every minute how many orders wait in the queue.
resource "aws_cloudwatch_metric_alarm" "line_is_long" {
  alarm_name          = "line-is-long"
  namespace           = "AWS/SQS"
  metric_name         = "ApproximateNumberOfMessagesVisible"
  dimensions          = { QueueName = "orders" }
  statistic           = "Maximum"
  period              = 60
  evaluation_periods  = 1
  comparison_operator = "GreaterThanThreshold"
  threshold           = 3
  alarm_actions       = [aws_autoscaling_policy.more_at_once.arn]
}
