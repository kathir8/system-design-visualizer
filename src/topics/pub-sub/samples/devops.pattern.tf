resource "aws_sns_topic" "events" {
  name = "events"
}

resource "aws_sqs_queue" "reader" {
  name = "events-report"
}

resource "aws_sns_topic_subscription" "reader" {
  topic_arn     = aws_sns_topic.events.arn
  protocol      = "sqs"
  endpoint      = aws_sqs_queue.reader.arn
  filter_policy = jsonencode({ name = [{ prefix = "orders." }] })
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
      Condition = { ArnEquals = { "aws:SourceArn" = aws_sns_topic.events.arn } }
    }]
  })
}
