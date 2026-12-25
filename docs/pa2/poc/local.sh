#!/bin/bash
# Local, disposable macOS arm64 cluster. Only the directory returned by mktemp is removed.
set -euo pipefail
cd "$(dirname "$0")"
[ "$(uname -sm)" = "Darwin arm64" ] || { echo "Use the separate database instructions in README.md"; exit 1; }
umask 077
work=$(mktemp -d /tmp/pa2.XXXXXXXX)
bin="$work/node_modules/@embedded-postgres/darwin-arm64/native/bin"
cleanup() {
  if test -e "$work/db/postmaster.pid"; then "$bin/pg_ctl" -D "$work/db" -m fast -w stop || return; fi
  if [[ "$work" == /tmp/pa2.???????? ]]; then rm -rf -- "$work"; fi
}
trap cleanup EXIT
npm install --prefix "$work" --no-audit --no-fund --ignore-scripts @embedded-postgres/darwin-arm64@17.12.0-beta.19
openssl rand -hex 24 > "$work/key"
"$bin/initdb" -D "$work/db" --no-locale --encoding=UTF8 -U pa2 --auth=scram-sha-256 --pwfile="$work/key" >/dev/null
"$bin/pg_ctl" -D "$work/db" -l "$work/server.log" -o "-h 127.0.0.1 -p 55468 -c unix_socket_directories=''" -w start
export PGPASSWORD=$(cat "$work/key")
export PA2_DATABASE_URL=postgres://pa2@127.0.0.1:55468/pa2_demo
node --input-type=module -e 'import pg from "pg";const c=new pg.Client({host:"127.0.0.1",port:55468,user:"pa2",database:"postgres"});await c.connect();await c.query("CREATE DATABASE pa2_demo");await c.end()'
npm test
npm run test:postgres
npm run test:browser
if [[ "${1:-}" == demo ]]; then npm start; fi
