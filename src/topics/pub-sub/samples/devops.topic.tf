locals {
  # Each service, and the topic it wants.
  readers = { stock = "orders", bill = "orders", rating = "reviews" }
}

resource "aws_sns_topic" "topic" {
  for_each = toset(["orders", "reviews"])
  name     = each.key
}

resource "aws_sqs_queue" "reader" {
  for_each = local.readers
  name     = "${each.value}-${each.key}"
}

resource "aws_sns_topic_subscription" "reader" {
  for_each  = local.readers
  topic_arn = aws_sns_topic.topic[each.value].arn
  protocol  = "sqs"
  endpoint  = aws_sqs_queue.reader[each.key].arn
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
      Condition = { ArnEquals = { "aws:SourceArn" = aws_sns_topic.topic[local.readers[each.key]].arn } }
    }]
  })
}
