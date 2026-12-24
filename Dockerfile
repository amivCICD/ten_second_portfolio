FROM ghcr.io/nginx/nginx-unprivileged:stable-alpine

COPY index.html main.js style.css /usr/share/nginx/html/

EXPOSE 8080
HEALTHCHECK --interval=15s --timeout=3s --start-period=5s --retries=3 \
  CMD ["wget", "-q", "-O", "/dev/null", "http://127.0.0.1:8080/"]
