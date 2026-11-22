#!/usr/bin/env bash
set -e

DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$DIR"

case "$1" in
  dev)
    bun run dev
    ;;
  build)
    bun run build
    ;;
  preview)
    bun run preview
    ;;
  up)
    podman-compose up -d --build
    echo "App running at http://localhost:8000"
    ;;
  down)
    podman-compose down
    ;;
  restart)
    podman-compose down
    podman-compose up -d --build
    echo "App restarted at http://localhost:8000"
    ;;
  logs)
    podman-compose logs -f
    ;;
  *)
    echo "Usage: ./run.sh [dev|build|preview|up|down|restart|logs]"
    exit 1
    ;;
esac
