#!/usr/bin/env bash
# OBRO' Panel — serverga o'rnatish (Ubuntu/Debian). Qayta ishga tushirsa ham xavfsiz (idempotent).
#
# Boshqa loyihalarga tegmaslik qoidalari:
#   - hamma fayl /opt/obro-panel ichida, egasi alohida "obro" tizim foydalanuvchisi;
#   - PostgreSQL'da faqat o'zining "obro_panel" roli va bazasi yaratiladi;
#   - gunicorn faqat 127.0.0.1:$API_PORT da (tashqariga ochilmaydi);
#   - nginx'ga faqat yangi /etc/nginx/sites-available/obro-panel fayli qo'shiladi,
#     reload'dan oldin "nginx -t" bilan tekshiriladi; boshqa saytlar fayllari o'zgarmaydi.
#
# Ishlatish (root):  PUBLIC_PORT=8088 API_PORT=8710 bash install.sh
set -euo pipefail

PUBLIC_PORT="${PUBLIC_PORT:-8090}"
API_PORT="${API_PORT:-8710}"
SERVER_NAME="${SERVER_NAME:-_}"
REPO="${REPO:-https://github.com/coding5565/Obro-agency.git}"
ROOT=/opt/obro-panel
APP=$ROOT/app
VENV=$ROOT/venv
ENV_FILE=$ROOT/.env
PY="${PYTHON:-python3}"

log() { printf '\n== %s\n' "$*"; }

log "Paketlar (faqat yetishmaganlari o'rnatiladi)"
need=()
for pkg in git nginx postgresql python3-venv; do
  dpkg -s "$pkg" >/dev/null 2>&1 || need+=("$pkg")
done
if [ ${#need[@]} -gt 0 ]; then
  apt-get update -qq
  DEBIAN_FRONTEND=noninteractive apt-get install -y -qq "${need[@]}"
fi
systemctl enable --now postgresql >/dev/null 2>&1 || true

log "Tizim foydalanuvchisi va papkalar"
id obro >/dev/null 2>&1 || useradd --system --home "$ROOT" --shell /usr/sbin/nologin obro
mkdir -p "$ROOT"/{media,static,frontend}

log "Kod"
if [ -n "${CODE_TARBALL:-}" ]; then
  # Kompyuterdan yuklangan arxiv (git archive). Eski kod o'rniga to'liq yangisi qo'yiladi.
  rm -rf "$APP.new" && mkdir -p "$APP.new"
  tar -xzf "$CODE_TARBALL" -C "$APP.new"
  rm -rf "$APP" && mv "$APP.new" "$APP"
elif [ -d "$APP/.git" ]; then
  git -C "$APP" fetch -q origin main && git -C "$APP" reset -q --hard origin/main
else
  git clone -q "$REPO" "$APP"
fi
if [ -n "${FRONTEND_TARBALL:-}" ]; then
  rm -rf "$ROOT/frontend" && mkdir -p "$ROOT/frontend"
  tar -xzf "$FRONTEND_TARBALL" -C "$ROOT/frontend"
fi

log "Python muhiti"
[ -d "$VENV" ] || "$PY" -m venv "$VENV"
"$VENV/bin/pip" install -q --upgrade pip
"$VENV/bin/pip" install -q -r "$APP/backend/requirements.txt"

log "Baza (faqat obro_panel)"
if [ ! -f "$ENV_FILE" ]; then
  DB_PASS="$(openssl rand -hex 24)"
  SECRET="$(openssl rand -hex 48)"
  BOT_SECRET="$(openssl rand -hex 32)"
  PUBLIC_IP="${PUBLIC_IP:-$(hostname -I | awk '{print $1}')}"
  cat > "$ENV_FILE" <<EOF
DJANGO_SETTINGS_MODULE=config.settings.prod
DJANGO_SECRET_KEY=$SECRET
DATABASE_URL=postgresql://obro_panel:$DB_PASS@127.0.0.1:${PG_PORT:-5432}/obro_panel
DJANGO_ALLOWED_HOSTS=$PUBLIC_IP,localhost,127.0.0.1
HTTPS_ENABLED=0
FRONTEND_URL=http://$PUBLIC_IP:$PUBLIC_PORT
STATIC_ROOT=$ROOT/static
MEDIA_ROOT=$ROOT/media
TELEGRAM_BOT_API_SECRET=$BOT_SECRET
TELEGRAM_BOT_USERNAME=
EOF
  sudo -u postgres psql -v ON_ERROR_STOP=1 -q <<SQL
DO \$\$ BEGIN
  IF NOT EXISTS (SELECT FROM pg_roles WHERE rolname = 'obro_panel') THEN
    CREATE ROLE obro_panel LOGIN PASSWORD '$DB_PASS';
  ELSE
    ALTER ROLE obro_panel WITH LOGIN PASSWORD '$DB_PASS';
  END IF;
END \$\$;
SQL
  sudo -u postgres psql -tAc "SELECT 1 FROM pg_database WHERE datname='obro_panel'" | grep -q 1 \
    || sudo -u postgres createdb -O obro_panel obro_panel
fi
chmod 600 "$ENV_FILE"
ln -sf "$ENV_FILE" "$APP/backend/.env"
# manage.py ham prod sozlamalari bilan ishlashi uchun
export DJANGO_SETTINGS_MODULE=config.settings.prod
set -a; . "$ENV_FILE"; set +a

log "Migratsiya va statik fayllar"
cd "$APP/backend"
"$VENV/bin/python" manage.py migrate --noinput -v 0
"$VENV/bin/python" manage.py createcachetable -v 0
"$VENV/bin/python" manage.py collectstatic --noinput -v 0
"$VENV/bin/python" manage.py seed_obro -v 0
chown -R obro:obro "$ROOT"
chmod 600 "$ENV_FILE"

log "gunicorn xizmati (127.0.0.1:$API_PORT)"
cat > /etc/systemd/system/obro-panel-api.service <<EOF
[Unit]
Description=OBRO' Panel API (gunicorn)
After=network.target postgresql.service

[Service]
User=obro
Group=obro
WorkingDirectory=$APP/backend
EnvironmentFile=$ENV_FILE
ExecStart=$VENV/bin/gunicorn config.wsgi:application --bind 127.0.0.1:$API_PORT --workers 3 --timeout 120
Restart=always
RestartSec=3

[Install]
WantedBy=multi-user.target
EOF
cat > /etc/systemd/system/obro-panel-reminders.service <<EOF
[Unit]
Description=OBRO' Panel ogohlantirishlari
After=network.target postgresql.service

[Service]
Type=oneshot
User=obro
Group=obro
WorkingDirectory=$APP/backend
EnvironmentFile=$ENV_FILE
ExecStart=$VENV/bin/python manage.py run_reminders
EOF
cat > /etc/systemd/system/obro-panel-reminders.timer <<EOF
[Unit]
Description=OBRO' Panel ogohlantirishlari: har 5 daqiqada

[Timer]
OnBootSec=2min
OnUnitActiveSec=5min
Persistent=true

[Install]
WantedBy=timers.target
EOF
cat > /etc/systemd/system/obro-panel-backup.service <<EOF
[Unit]
Description=OBRO' Panel kunlik baza nusxasi
After=network-online.target postgresql.service

[Service]
Type=oneshot
User=obro
Group=obro
WorkingDirectory=$APP/backend
EnvironmentFile=$ENV_FILE
Environment=BACKUP_DIR=$ROOT/backups
ExecStart=$VENV/bin/python manage.py backup_db
EOF
cat > /etc/systemd/system/obro-panel-backup.timer <<EOF
[Unit]
Description=OBRO' Panel baza nusxasi: har kuni 21:00 (Toshkent)

[Timer]
OnCalendar=*-*-* 21:00:00 Asia/Tashkent
Persistent=true

[Install]
WantedBy=timers.target
EOF
mkdir -p "$ROOT/backups" && chown obro:obro "$ROOT/backups" && chmod 700 "$ROOT/backups"
BOT_ENV=$ROOT/bot.env
if [ -f "$BOT_ENV" ]; then
  log "Telegram bot"
  [ -d "$ROOT/botvenv" ] || "$PY" -m venv "$ROOT/botvenv"
  "$ROOT/botvenv/bin/pip" install -q -r "$APP/bot/requirements.txt"
  chown obro:obro "$BOT_ENV" && chmod 600 "$BOT_ENV"
  cat > /etc/systemd/system/obro-panel-bot.service <<EOF
[Unit]
Description=OBRO' Panel Telegram boti
After=network-online.target obro-panel-api.service

[Service]
User=obro
Group=obro
WorkingDirectory=$APP/bot
EnvironmentFile=$BOT_ENV
ExecStart=$ROOT/botvenv/bin/python -m obro_bot
Restart=always
RestartSec=5

[Install]
WantedBy=multi-user.target
EOF
fi
systemctl daemon-reload
systemctl enable --now obro-panel-api >/dev/null
systemctl enable --now obro-panel-backup.timer >/dev/null
if [ -f "$BOT_ENV" ]; then
  systemctl enable obro-panel-bot >/dev/null
  systemctl restart obro-panel-bot
fi
systemctl restart obro-panel-api
systemctl enable --now obro-panel-reminders.timer >/dev/null

log "nginx (port $PUBLIC_PORT, faqat yangi fayl)"
# Yangi sozlama panel uchun app.html, xatolar uchun 404.html ni talab qiladi (frontend/scripts/prerender.mjs yasaydi).
# Eski build bilan yozilsa, kabinet ochilmay qoladi — shuning uchun to'xtaymiz.
for f in index.html app.html 404.html; do
  [ -f "$ROOT/frontend/$f" ] || { echo "XATO: $ROOT/frontend/$f yo'q. FRONTEND_TARBALL (npm run build natijasi) bilan qayta ishga tushiring." >&2; exit 1; }
done
# Let's Encrypt tekshiruvi va sertifikat yangilanishi uchun papka.
mkdir -p /var/www/letsencrypt
APP_LOCATIONS="
    client_max_body_size 300m;
    root $ROOT/frontend;
    index index.html;

    # Matnli fayllar siqib yuboriladi (JS, CSS, JSON, SVG, XML). HTML'ni nginx o'zi doim siqadi.
    gzip on;
    gzip_vary on;
    gzip_comp_level 5;
    gzip_min_length 1024;
    gzip_types text/css application/javascript text/javascript application/json application/manifest+json image/svg+xml application/xml text/xml text/plain;

    location ^~ /api/ {
        proxy_pass http://127.0.0.1:$API_PORT;
        proxy_set_header Host \$http_host;
        proxy_set_header X-Real-IP \$remote_addr;
        proxy_set_header X-Forwarded-For \$proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto \$scheme;
        proxy_read_timeout 300;
    }
    location ^~ /admin/ {
        proxy_pass http://127.0.0.1:$API_PORT;
        proxy_set_header Host \$http_host;
        proxy_set_header X-Forwarded-Proto \$scheme;
        add_header X-Robots-Tag \"noindex, nofollow\" always;
    }
    location ^~ /static/ { alias $ROOT/static/; expires 7d; }
    # Yopiq fayllar: faqat panel ruxsat bergandan keyin (X-Accel-Redirect), to'g'ridan-to'g'ri ochilmaydi.
    location ^~ /protected-media/ { internal; alias $ROOT/media/; }
    # Vite fayl nomlari hash bilan: bir yilga keshlanadi, bitta Cache-Control sarlavhasi.
    location ^~ /assets/ { add_header Cache-Control \"public, max-age=31536000, immutable\"; try_files \$uri =404; }
    # Telefon ilovasi: manifest o'z turi bilan, service worker esa keshsiz (yangilanish darhol yetib borsin).
    location = /manifest.webmanifest { types { } default_type application/manifest+json; add_header Cache-Control \"no-cache\"; }
    location = /sw.js { add_header Cache-Control \"no-cache\"; }
    # /index.html, /narxlar/index.html → toza manzil (/, /narxlar/). \$request_uri — brauzer so'ragan asl manzil,
    # shuning uchun nginx'ning ichki index.html o'tishi bu qoidaga tushmaydi (aylanib qolmaydi).
    if (\$request_uri ~ \"^(?<idx_dir>[^?]*/)index\\.html(?:\\?.*)?\$\") { return 301 \$idx_dir; }
    # «Xizmatlar» alohida sahifa emas: bosh sahifadagi bo'limga.
    location = /xizmatlar { return 301 /#xizmatlar; }
    location = /xizmatlar/ { return 301 /#xizmatlar; }
    # Ommaviy sahifalar build paytida tayyor HTML bo'lib chiqadi (frontend/scripts/prerender.mjs):
    # / → index.html, /narxlar/ → narxlar/index.html va h.k. Papka manzili «/» siz so'ralsa, nginx 301 bilan «/» qo'shadi.
    location = / { add_header Cache-Control \"no-cache\"; try_files /index.html =404; }
    location = /index.html { add_header Cache-Control \"no-cache\"; }
    # Panel (kabinet) manzillari: bo'sh qobiq app.html, qidiruvdan yashirilgan (robots.txt'da yopilmaydi — aks holda
    # bu sarlavha o'qilmaydi). Ro'yxat frontend/src/pages/public/site.ts dagi PANEL_PREFIXES bilan bir xil bo'lsin.
    location ~ ^/(login|jamoa|invite|kirish|ilova|app|portal)(/|\$) {
        add_header X-Robots-Tag \"noindex, nofollow\" always;
        add_header Cache-Control \"no-cache\";
        try_files /app.html =404;
    }
    location = /app.html { internal; }
    # Mavjud bo'lmagan manzil — haqiqiy 404 holati va «Sahifa topilmadi» sahifasi (avval bosh sahifa 200 bilan qaytardi).
    error_page 404 /404.html;
    error_page 403 =404 /404.html;
    location = /404.html { internal; add_header X-Robots-Tag \"noindex\" always; add_header Cache-Control \"no-cache\"; }
    # HTML keshlanmaydi: har deploy'da eski /assets/ fayllari o'chadi, eski HTML ularni so'ramasligi kerak.
    location ~ \\.html\$ { add_header Cache-Control \"no-cache\"; }
    location / { }"
ACME="location ^~ /.well-known/acme-challenge/ { root /var/www/letsencrypt; }"
CERT_DIR="/etc/letsencrypt/live/${CERT_DOMAIN:-none}"
if [ -n "${CERT_DOMAIN:-}" ] && [ -f "$CERT_DIR/fullchain.pem" ]; then
  # Sertifikat bor: hamma http so'rov (IP orqali ham) https://domenga yo'naltiriladi.
  cat > /etc/nginx/sites-available/obro-panel <<EOF
server {
    listen $PUBLIC_PORT;
    listen [::]:$PUBLIC_PORT;
    server_name $SERVER_NAME;
    $ACME
    location / { return 301 https://$CERT_DOMAIN\$request_uri; }
}
# www.domen — asosiy domenga 301 (bitta manzil: qidiruvda nusxa bo'lmaydi). Sertifikat www'ni ham qamraydi.
server {
    listen 443 ssl http2;
    listen [::]:443 ssl http2;
    server_name www.$CERT_DOMAIN;
    ssl_certificate $CERT_DIR/fullchain.pem;
    ssl_certificate_key $CERT_DIR/privkey.pem;
    ssl_protocols TLSv1.2 TLSv1.3;
    ssl_session_cache shared:obro_ssl:10m;
    return 301 https://$CERT_DOMAIN\$request_uri;
}
server {
    listen 443 ssl http2;
    listen [::]:443 ssl http2;
    server_name $CERT_DOMAIN;
    ssl_certificate $CERT_DIR/fullchain.pem;
    ssl_certificate_key $CERT_DIR/privkey.pem;
    ssl_protocols TLSv1.2 TLSv1.3;
    ssl_session_cache shared:obro_ssl:10m;
    $ACME
$APP_LOCATIONS
}
EOF
else
  cat > /etc/nginx/sites-available/obro-panel <<EOF
server {
    listen $PUBLIC_PORT;
    listen [::]:$PUBLIC_PORT;
    server_name $SERVER_NAME;
    $ACME
$APP_LOCATIONS
}
EOF
fi
ln -sf /etc/nginx/sites-available/obro-panel /etc/nginx/sites-enabled/obro-panel
nginx -t
systemctl reload nginx

if command -v ufw >/dev/null && ufw status | grep -q "Status: active"; then
  log "ufw: $PUBLIC_PORT/tcp ochildi"
  ufw allow "$PUBLIC_PORT/tcp" >/dev/null
fi

log "Tayyor: http://<server-ip>:$PUBLIC_PORT"
