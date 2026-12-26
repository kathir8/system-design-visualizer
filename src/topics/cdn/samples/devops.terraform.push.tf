# The files are sent to a storage bucket in every region, before anybody asks.
# The edge servers of a region read from the bucket beside them. Needs version 6 of the AWS provider.
locals {
  regions = toset(["ap-south-1", "eu-west-2", "us-east-1"]) # Mumbai, London, Virginia
  files   = fileset("${path.module}/files", "**")
}

resource "aws_s3_bucket" "near" {
  for_each = local.regions
  region   = each.key
  bucket   = "news-example-${each.key}"
}

resource "aws_s3_object" "page" {
  # Every file goes to every region.
  for_each = { for pair in setproduct(local.regions, local.files) : "${pair[0]}/${pair[1]}" => { region = pair[0], file = pair[1] } }

  region        = each.value.region
  bucket        = aws_s3_bucket.near[each.value.region].id
  key           = "files/${each.value.file}"
  source        = "${path.module}/files/${each.value.file}"
  content_type  = "text/plain"
  cache_control = "public, max-age=31536000, immutable"
}
