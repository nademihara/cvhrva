FROM docker.io/library/php:8.4-cli-alpine

# Install system dependencies
RUN apk add --no-cache \
    tini \
    sqlite-libs \
    curl \
    git \
    unzip \
    libzip-dev

# Copy composer binary from official composer image
COPY --from=docker.io/library/composer:latest /usr/bin/composer /usr/bin/composer

WORKDIR /var/www/html

EXPOSE 8000

ENTRYPOINT ["/sbin/tini", "--"]
CMD ["php", "artisan", "serve", "--host=0.0.0.0", "--port=8000"]
