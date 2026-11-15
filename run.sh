#!/usr/bin/env bash
set -e

DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$DIR"

case "$1" in
  up)
    echo "Starting Laravel container with podman-compose..."
    podman-compose up -d
    echo "App running at http://localhost:8000"
    ;;
  down)
    echo "Stopping Laravel container..."
    podman-compose down
    ;;
  restart)
    podman-compose down
    podman-compose up -d
    echo "App restarted at http://localhost:8000"
    ;;
  logs)
    podman-compose logs -f
    ;;
  artisan)
    shift
    podman run --rm -it -v "$DIR":/var/www/html:z localhost/portori-app:latest php artisan "$@"
    ;;
  composer)
    shift
    podman run --rm -it -v "$DIR":/var/www/html:z localhost/portori-app:latest composer "$@"
    ;;
  test)
    podman run --rm -v "$DIR":/var/www/html:z localhost/portori-app:latest php artisan test
    ;;
  build)
    podman build -t portori-app .
    ;;
  *)
    echo "Usage: ./run.sh [up|down|restart|logs|artisan|composer|test|build]"
    exit 1
    ;;
esac
