provider "aws" {
  region = "ap-south-1"
}

# Object storage: a bucket. It has no size, because it always has place.
resource "aws_s3_bucket" "photos" {
  bucket_prefix = "art-shop-photos-"
}

# Keep the old photo too, when a new one comes with the same key.
resource "aws_s3_bucket_versioning" "photos" {
  bucket = aws_s3_bucket.photos.id

  versioning_configuration {
    status = "Enabled"
  }
}

# No stranger can see a photo. Only a signed link opens it.
resource "aws_s3_bucket_public_access_block" "photos" {
  bucket                  = aws_s3_bucket.photos.id
  block_public_acls       = true
  block_public_policy     = true
  ignore_public_acls      = true
  restrict_public_buckets = true
}
