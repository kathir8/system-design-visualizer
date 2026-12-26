# The workers look into "urgent" first. Only when it is empty, they look into "normal".
resource "aws_sqs_queue" "orders" {
  for_each = toset(["urgent", "normal"])

  name                       = "orders-${each.key}"
  visibility_timeout_seconds = 30

  redrive_policy = jsonencode({
    deadLetterTargetArn = aws_sqs_queue.dead.arn
    maxReceiveCount     = 3
  })
}

resource "aws_sqs_queue" "dead" {
  name = "orders-dead"
}
