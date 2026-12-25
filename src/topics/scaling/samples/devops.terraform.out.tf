# Many servers of a normal size. To grow, change the number.

variable "servers" {
  default = 4
}

variable "image" {
  description = "The machine image with our app"
}

resource "aws_instance" "shop" {
  count         = var.servers
  ami           = var.image
  instance_type = "m7i.large" # 2 vCPUs
}
