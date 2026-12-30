#!/usr/bin/env bash
# Backend Laravel sekali pakai untuk test e2e. Database selalu di /tmp.
set -euo pipefail
cd "${API_DIR:-$(dirname "$0")/../../api-warehouse-project}"

export APP_ENV=local APP_DEBUG=true APP_URL=http://localhost:8001
export DB_CONNECTION=sqlite DB_DATABASE=/tmp/warehouse-e2e.sqlite DB_URL=
export SESSION_DRIVER=file SESSION_DOMAIN=localhost SESSION_SECURE_COOKIE=false
export CACHE_STORE=array QUEUE_CONNECTION=sync MAIL_MAILER=array FILESYSTEM_DISK=public
export SANCTUM_STATEFUL_DOMAINS=localhost:5174
APP_KEY="base64:$(php -r 'echo base64_encode(random_bytes(32));')"
export APP_KEY

# Config cache mengabaikan environment di atas, jadi tolak sebelum migrate:fresh.
[ ! -f bootstrap/cache/config.php ] || { echo "Jalankan 'php artisan config:clear' dulu." >&2; exit 1; }
php artisan config:show database.connections.sqlite.database | grep -q '/tmp/warehouse-e2e.sqlite'

rm -f "$DB_DATABASE" && touch "$DB_DATABASE"
php artisan migrate:fresh --seed --force
# Seeder memakai nomor telepon acak; dibuat tetap agar screenshot bisa dibandingkan.
php artisan tinker --execute='foreach (App\Models\User::all() as $u) { $u->forceFill(["phone" => "08120000000".$u->id, "created_at" => "2026-01-0".$u->id])->save(); }'
[ -e public/storage ] || php artisan storage:link
exec php artisan serve --port=8001 --no-reload
