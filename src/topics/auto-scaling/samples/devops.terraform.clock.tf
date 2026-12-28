# Every evening at 7:50: four servers.
resource "aws_autoscaling_schedule" "before_the_class" {
  scheduled_action_name  = "before-the-class"
  autoscaling_group_name = "shop"
  recurrence             = "50 19 * * *"
  time_zone              = "Asia/Kolkata"
  min_size               = 4
  max_size               = 5
  desired_capacity       = 4
}

# Every evening at 9:00: back to one.
resource "aws_autoscaling_schedule" "after_the_class" {
  scheduled_action_name  = "after-the-class"
  autoscaling_group_name = "shop"
  recurrence             = "0 21 * * *"
  time_zone              = "Asia/Kolkata"
  min_size               = 1
  max_size               = 5
  desired_capacity       = 1
}
