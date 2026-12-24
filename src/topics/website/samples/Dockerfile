# Start from a small computer with NGINX inside.
FROM nginx:alpine

# Our settings for NGINX.
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Put our page in the folder NGINX reads.
COPY index.html /usr/share/nginx/html/

# People reach it through door number 80.
EXPOSE 80
