resource "aws_sns_topic" "prices" {
  name = "prices"
}

# One queue for each service that needs the new price.
resource "aws_sqs_queue" "reader" {
  for_each = toset(["website", "app", "bill", "report"])
  name     = "prices-${each.key}"
}

resource "aws_sns_topic_subscription" "reader" {
  for_each  = aws_sqs_queue.reader
  topic_arn = aws_sns_topic.prices.arn
  protocol  = "sqs"
  endpoint  = each.value.arn
}

# The queue must allow this topic to write into it.
resource "aws_sqs_queue_policy" "reader" {
  for_each  = aws_sqs_queue.reader
  queue_url = aws_sqs_queue.reader[each.key].url
  policy = jsonencode({
    Version = "2012-10-17"
    Statement = [{
      Effect    = "Allow"
      Principal = { Service = "sns.amazonaws.com" }
      Action    = "sqs:SendMessage"
      Resource  = aws_sqs_queue.reader[each.key].arn
      Condition = { ArnEquals = { "aws:SourceArn" = aws_sns_topic.prices.arn } }
    }]
  })
}
