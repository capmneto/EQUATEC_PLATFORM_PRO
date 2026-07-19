#!/usr/bin/env bash
set -euo pipefail

DOMAIN="${DOMAIN:-contracts.equatec-eng.com.br}"
APP_DIR="${APP_DIR:-/opt/equatec-contracts}"

cd "$APP_DIR"

export NEXTAUTH_URL="https://${DOMAIN}"
export NEXT_PUBLIC_SITE_URL="https://${DOMAIN}"

npm ci
npx prisma generate
npx prisma migrate deploy

docker compose -f docker-compose.contracts.yml up -d --build

echo "EQUATEC Contracts publicado em https://${DOMAIN}"
