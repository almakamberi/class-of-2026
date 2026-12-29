# Class of 2026 site, served by nginx at http://localhost:8080/class-of-2026/
#   docker compose up -d        (or: docker build -t class-of-2026 . && docker run -d -p 8080:80 class-of-2026)
FROM nginx:1.27-alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY . /usr/share/nginx/html/class-of-2026/
EXPOSE 80
HEALTHCHECK CMD wget -qO- http://127.0.0.1/class-of-2026/ >/dev/null || exit 1
