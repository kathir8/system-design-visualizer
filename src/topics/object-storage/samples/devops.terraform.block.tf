provider "aws" {
  region = "ap-south-1"
}

variable "server_id" {
  type = string # the ID of the server that gets the disk
}

data "aws_instance" "server" {
  instance_id = var.server_id
}

# Block storage: a disk with a fixed size, in the same zone as the server.
resource "aws_ebs_volume" "disk" {
  availability_zone = data.aws_instance.server.availability_zone
  type              = "gp3"
  size              = 20 # GiB
  encrypted         = true
}

# The disk is connected to this one server.
resource "aws_volume_attachment" "disk" {
  device_name = "/dev/sdf"
  volume_id   = aws_ebs_volume.disk.id
  instance_id = data.aws_instance.server.id
}
