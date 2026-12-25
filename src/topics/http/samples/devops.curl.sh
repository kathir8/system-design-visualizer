# Type these lines in a terminal, while the server runs.
url=http://localhost:3000/api/orders
json='Content-Type: application/json'

# -i also shows the status and the headers of the response.
curl -i -X POST "$url" -H "$json" -d '{"rice":2,"sugar":1}'
curl -i "$url/1"
curl -i -X PATCH "$url/1" -H "$json" -d '{"rice":5}'
curl -i -X PUT "$url/1" -H "$json" -d '{"rice":3,"sugar":1}'
curl -i -X DELETE "$url/1"

# The order is gone now, so this one says 404.
curl -i "$url/1"

# -v shows the request too: lines with > go out, lines with < come back.
curl -v "$url/1"
