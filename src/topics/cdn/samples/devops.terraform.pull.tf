# CloudFront is the CDN of Amazon. It asks your origin when it does not have a file.

# How long a copy may stay is written in Cache-Control, which the origin sends.
data "aws_cloudfront_cache_policy" "origin_decides" {
  name = "UseOriginCacheControlHeaders"
}

resource "aws_cloudfront_distribution" "news" {
  enabled = true

  origin {
    origin_id   = "news-origin"
    domain_name = "origin.example.com"

    custom_origin_config {
      http_port              = 80
      https_port             = 443
      origin_protocol_policy = "https-only"
      origin_ssl_protocols   = ["TLSv1.2"]
    }
  }

  default_cache_behavior {
    target_origin_id       = "news-origin"
    cache_policy_id        = data.aws_cloudfront_cache_policy.origin_decides.id
    allowed_methods        = ["GET", "HEAD"]
    cached_methods         = ["GET", "HEAD"]
    viewer_protocol_policy = "redirect-to-https"
  }

  restrictions {
    geo_restriction {
      restriction_type = "none"
      locations        = []
    }
  }

  viewer_certificate {
    cloudfront_default_certificate = true
  }
}
