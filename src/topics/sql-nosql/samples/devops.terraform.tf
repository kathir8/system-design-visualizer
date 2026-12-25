provider "aws" {
  region = "ap-south-1" # Mumbai
}

# SQL: the payments, in PostgreSQL. You choose the size of one machine.
resource "aws_db_instance" "payments" {
  identifier                  = "travel-payments"
  engine                      = "postgres"
  instance_class              = "db.t4g.micro"
  allocated_storage           = 20
  username                    = "kavi"
  manage_master_user_password = true
  storage_encrypted           = true
  backup_retention_period     = 7
  final_snapshot_identifier   = "travel-payments-last-copy"
}

# NoSQL: the trip plans, in DynamoDB. You choose no machine at all.
resource "aws_dynamodb_table" "trips" {
  name         = "trips"
  billing_mode = "PAY_PER_REQUEST"
  hash_key     = "name"

  # Only the key has a fixed name and type. Each trip can have other details.
  attribute {
    name = "name"
    type = "S"
  }
}
