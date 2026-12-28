provider "aws" {
  region = "ap-south-1"
}

resource "aws_s3_bucket" "photos" {
  bucket_prefix = "art-shop-photos-"
}

# Archive storage: the photos that must be kept for ten years. It takes hours to get them back.
resource "aws_s3_object" "archive" {
  bucket        = aws_s3_bucket.photos.id
  key           = "ten-years-ago.zip"
  source        = "ten-years-ago.zip"
  storage_class = "DEEP_ARCHIVE"
}
