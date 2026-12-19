# Kia Bangladesh — VPS Deployment & PostgreSQL CMS Guide

This repository ships with a single-VPS production stack (**Next.js 16 + Custom Embedded `/admin` CMS + Local PostgreSQL 16 + Caddy automatic HTTPS**) that costs **\$0/month** in software licenses.

## 1. Prepare Your Ubuntu 22.04 / 24.04 VPS

```bash
ufw allow OpenSSH
ufw allow 80
ufw allow 443
ufw --force enable

# Recommended 4 GB swap on 4 GB RAM VPS plans for Next.js builds
fallocate -l 4G /swapfile
chmod 600 /swapfile
mkswap /swapfile
swapon /swapfile
echo '/swapfile none swap sw 0 0' >> /etc/fstab

# Install Docker Engine + Compose
curl -fsSL https://get.docker.com | sh
```

## 2. Clone & Configure `.env`

```bash
mkdir -p /opt/kia_bangladesh /var/www/kia-uploads /var/backups/kia
git clone https://github.com/Farhan69420/kia_bangladesh_revamp.git /opt/kia_bangladesh
cd /opt/kia_bangladesh
cp .env.example .env
nano .env
```

Set `DOMAIN`, `POSTGRES_PASSWORD`, `ADMIN_EMAIL`, and `ADMIN_PASSWORD` in `.env`.

## 3. Build, Launch & Seed PostgreSQL

```bash
docker compose up -d --build
docker compose exec web npm run db:push
docker compose exec web npm run db:seed
```

- Public site: `https://<YOUR-DOMAIN>`
- Embedded CMS & Lead CRM: `https://<YOUR-DOMAIN>/admin`

## 4. Uploading a Local Database from Windows to VPS (Optional)

If you created content locally and want to transfer that exact database to your VPS:

```powershell
# On Windows PC
docker exec kia-db pg_dump -U kia_admin -d kia_bangladesh --clean --if-exists > kia_dump.sql
scp kia_dump.sql root@<VPS-IP>:/opt/kia_bangladesh/

# On VPS
docker exec -i kia-db psql -U kia_admin -d kia_bangladesh < /opt/kia_bangladesh/kia_dump.sql
```

## 5. Future Code Updates (Zero Data Loss)

```bash
cd /opt/kia_bangladesh
git pull origin main
docker compose up -d --build
docker compose exec web npm run db:push
```

## 6. Automated Nightly Backups

```bash
chmod +x /opt/kia_bangladesh/scripts/backup-db.sh
crontab -e
```

Add:

```cron
0 3 * * * /opt/kia_bangladesh/scripts/backup-db.sh >> /var/log/kia-backup.log 2>&1
```
