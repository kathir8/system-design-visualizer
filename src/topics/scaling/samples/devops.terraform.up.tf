# One server. To make it bigger, change its type.

variable "image" {
  description = "The machine image with our app"
}

resource "aws_instance" "shop" {
  ami           = var.image
  instance_type = "m7i.xlarge" # 4 vCPUs. The next size, m7i.2xlarge, has 8.
}
