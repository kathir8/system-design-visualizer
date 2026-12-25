# Two groups of servers. Each group has its own job and its own size.

variable "image" {
  description = "The machine image with our app"
}

resource "aws_instance" "shop" {
  count         = 3
  ami           = var.image
  instance_type = "m7i.large"
}

resource "aws_instance" "reports" {
  count         = 2
  ami           = var.image
  instance_type = "m7i.2xlarge"
}
