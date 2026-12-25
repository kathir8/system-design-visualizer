# One server for each group of users. Each one keeps only its own data.

variable "image" {
  description = "The machine image with our app"
}

variable "groups" {
  default = ["group-1", "group-2", "group-3"]
}

resource "aws_instance" "users" {
  for_each      = toset(var.groups)
  ami           = var.image
  instance_type = "m7i.large"
  tags          = { Name = each.key }
}
