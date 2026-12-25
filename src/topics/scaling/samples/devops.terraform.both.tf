# A few servers, and each one is strong.

variable "image" {
  description = "The machine image with our app"
}

resource "aws_instance" "shop" {
  count         = 2
  ami           = var.image
  instance_type = "m7i.2xlarge" # 8 vCPUs
}
