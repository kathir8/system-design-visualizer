# CloudFront is the CDN of Amazon. Here all its edge servers ask one bigger cache first, the origin shield.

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

    # Choose the region that is nearest to your origin.
    origin_shield {
      enabled              = true
      origin_shield_region = "ap-south-1"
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
