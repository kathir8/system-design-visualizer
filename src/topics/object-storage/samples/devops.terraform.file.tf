provider "aws" {
  region = "ap-south-1"
}

variable "subnet_ids" {
  type = set(string) # the networks of the servers, one in each zone
}

variable "security_group_id" {
  type = string # it lets only your servers in, on port 2049 (NFS)
}

# File storage: one shared drive. It has no size here, because it grows by itself.
resource "aws_efs_file_system" "shared" {
  encrypted = true

  lifecycle_policy {
    transition_to_ia = "AFTER_30_DAYS"
  }
}

# A door to the drive in each network. Every server there can open the same folders.
resource "aws_efs_mount_target" "door" {
  for_each        = var.subnet_ids
  file_system_id  = aws_efs_file_system.shared.id
  subnet_id       = each.value
  security_groups = [var.security_group_id]
}
