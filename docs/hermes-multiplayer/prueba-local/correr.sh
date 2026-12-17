#!/usr/bin/env bash
# Levanta un Postgres desechable sin red, aplica 001-012 (012 dos veces) y corre prueba_012.sql.
set -u
cd "$(dirname "$0")"; M="$(git rev-parse --show-toplevel)/supabase/migrations"
docker rm -f omona-pg-prueba >/dev/null 2>&1
docker run -d --rm --name omona-pg-prueba --network none -e POSTGRES_PASSWORD=prueba postgres:14-alpine >/dev/null
for i in $(seq 1 30); do docker exec omona-pg-prueba pg_isready -U postgres >/dev/null 2>&1 && break; sleep 1; done; sleep 2
run(){ docker exec -i omona-pg-prueba psql -U postgres -v ON_ERROR_STOP=1 -q "$@"; }
run < 000_stub_supabase.sql >/dev/null 2>&1 && echo "OK stub"
for f in $M/0*.sql; do run < $f >/dev/null 2>/tmp/err.txt && echo "OK $(basename $f)" || { echo "FALLA $(basename $f)"; cat /tmp/err.txt; }; done
run < $M/012_hermes_multiplayer.sql >/dev/null 2>/tmp/err.txt && echo "OK 012 segunda pasada" || { echo "FALLA 012 segunda pasada"; cat /tmp/err.txt; }
docker exec -i omona-pg-prueba psql -U postgres -q -P pager=off < prueba_012.sql 2>&1
docker rm -f omona-pg-prueba >/dev/null 2>&1
