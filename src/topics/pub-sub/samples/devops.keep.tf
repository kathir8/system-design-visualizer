resource "aws_sns_topic" "prices" {
  name = "prices"
}

resource "aws_sqs_queue" "reader" {
  name                      = "prices-bill"
  message_retention_seconds = 1209600 # 14 days, the longest time
}

resource "aws_sns_topic_subscription" "reader" {
  topic_arn = aws_sns_topic.prices.arn
  protocol  = "sqs"
  endpoint  = aws_sqs_queue.reader.arn
}

# The queue must allow this topic to write into it.
resource "aws_sqs_queue_policy" "reader" {
  queue_url = aws_sqs_queue.reader.url
  policy = jsonencode({
    Version = "2012-10-17"
    Statement = [{
      Effect    = "Allow"
      Principal = { Service = "sns.amazonaws.com" }
      Action    = "sqs:SendMessage"
      Resource  = aws_sqs_queue.reader.arn
      Condition = { ArnEquals = { "aws:SourceArn" = aws_sns_topic.prices.arn } }
    }]
  })
}
