provider "aws" {
  region = "ap-south-1"
}

resource "aws_s3_bucket" "photos" {
  bucket_prefix = "art-shop-photos-"
}

# Cool storage: the photos of last year. Cheaper to keep, but each read has a fee.
resource "aws_s3_object" "last_year" {
  bucket        = aws_s3_bucket.photos.id
  key           = "last-year.zip"
  source        = "last-year.zip"
  storage_class = "STANDARD_IA"
}
