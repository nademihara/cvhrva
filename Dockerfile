FROM oven/bun:1.4.5-alpine AS builder

WORKDIR /app

COPY package.json bun.lock ./
RUN bun install --frozen-lockfile

COPY . .
RUN bun run build

FROM nginx:alpine

COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=builder /app/build /usr/share/nginx/html
COPY docker-entrypoint.sh /usr/local/bin/portori-entrypoint
RUN chmod +x /usr/local/bin/portori-entrypoint

EXPOSE 80
ENTRYPOINT ["/usr/local/bin/portori-entrypoint"]
