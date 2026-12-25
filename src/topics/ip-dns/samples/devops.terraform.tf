# The list of names for example.com, kept in Amazon Route 53.
resource "aws_route53_zone" "main" {
  name = "example.com"
}

# A record: this name leads to this number.
resource "aws_route53_record" "site" {
  zone_id = aws_route53_zone.main.zone_id
  name    = "example.com"
  type    = "A"
  ttl     = 300
  records = ["203.0.113.24"]
}

# CNAME record: www is the same as example.com.
resource "aws_route53_record" "www" {
  zone_id = aws_route53_zone.main.zone_id
  name    = "www.example.com"
  type    = "CNAME"
  ttl     = 300
  records = ["example.com"]
}

# MX record: letters go to the mail server, which has a number of its own.
resource "aws_route53_record" "mail_server" {
  zone_id = aws_route53_zone.main.zone_id
  name    = "mail.example.com"
  type    = "A"
  ttl     = 300
  records = ["203.0.113.52"]
}

resource "aws_route53_record" "mail" {
  zone_id = aws_route53_zone.main.zone_id
  name    = "example.com"
  type    = "MX"
  ttl     = 3600
  records = ["10 mail.example.com"]
}
