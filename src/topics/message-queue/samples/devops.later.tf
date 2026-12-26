resource "aws_sqs_queue" "unpaid" {
  name                       = "unpaid-seats"
  delay_seconds              = 600 # ten minutes to pay, 900 is the most
  visibility_timeout_seconds = 30

  redrive_policy = jsonencode({
    deadLetterTargetArn = aws_sqs_queue.dead.arn
    maxReceiveCount     = 3
  })
}

resource "aws_sqs_queue" "dead" {
  name = "unpaid-seats-dead"
}
