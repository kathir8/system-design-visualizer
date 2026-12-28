provider "aws" {
  region = "ap-south-1"
}

resource "aws_s3_bucket" "photos" {
  bucket_prefix = "art-shop-photos-"
}

# Hot storage: a photo that many people open this week.
resource "aws_s3_object" "week" {
  bucket        = aws_s3_bucket.photos.id
  key           = "boat-17.jpg"
  source        = "boat-17.jpg"
  storage_class = "STANDARD"
}
