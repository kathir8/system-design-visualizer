# What one server looks like.
resource "aws_launch_template" "shop" {
  name          = "shop"
  image_id      = "ami-0123456789abcdef0"
  instance_type = "t3.small"
}

# A group of the same servers. It can have 1 to 5 of them.
resource "aws_autoscaling_group" "shop" {
  name                = "shop"
  min_size            = 1
  max_size            = 5
  vpc_zone_identifier = ["subnet-0aaa", "subnet-0bbb"]

  launch_template {
    id = aws_launch_template.shop.id
  }
}
