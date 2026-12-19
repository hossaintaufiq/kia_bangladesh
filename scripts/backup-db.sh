#!/usr/bin/env bash
set -euo pipefail

BACKUP_DIR="/var/backups/kia"
RETENTION_DAYS=14
TIMESTAMP=$(date +"%Y-%m-%d_%H-%M")
DB_USER="${POSTGRES_USER:-kia_admin}"
DB_NAME="${POSTGRES_DB:-kia_bangladesh}"

mkdir -p "$BACKUP_DIR"

echo "[$(date)] Backing up PostgreSQL database $DB_NAME..."
docker exec kia-db pg_dump -U "$DB_USER" -d "$DB_NAME" --clean --if-exists | gzip > "$BACKUP_DIR/db-${TIMESTAMP}.sql.gz"

echo "[$(date)] Pruning backups older than ${RETENTION_DAYS} days..."
find "$BACKUP_DIR" -name "db-*.sql.gz" -mtime +"$RETENTION_DAYS" -delete

echo "[$(date)] Backup complete: $BACKUP_DIR/db-${TIMESTAMP}.sql.gz"
