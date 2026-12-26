resource "aws_sns_topic" "score" {
  name = "score"
}

# SNS and SQS always keep a copy for some time. This is the shortest time.
resource "aws_sqs_queue" "reader" {
  name                      = "score-website"
  message_retention_seconds = 60
}

resource "aws_sns_topic_subscription" "reader" {
  topic_arn = aws_sns_topic.score.arn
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
      Condition = { ArnEquals = { "aws:SourceArn" = aws_sns_topic.score.arn } }
    }]
  })
}
