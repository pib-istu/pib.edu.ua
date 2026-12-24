#!/usr/bin/env bash
# cPanel keeps the PHP version of the site as a marked block in the server's `.htaccess`, which the build overwrites.
# Adds that block to the build's `.htaccess`, or fails if the result could break the site.
#
# Usage: keep-php-version.sh <copy of the server's .htaccess> <build's .htaccess>
set -euo pipefail

server_file=$1
build_file=$2

fail() {
  echo "::error::$1. Nothing was changed on the server."
  exit 1
}

[ -s "$build_file" ] || fail "$build_file is missing or empty"
[ ! -L "$server_file" ] || fail "The server's .htaccess is a symlink, and deploy would replace it with a file"
# The server has no `.htaccess` yet
[ -e "$server_file" ] || exit 0

block=$(awk '
  /# php -- BEGIN cPanel-generated handler/ { if (inside) { broken = 1; exit }; inside = 1 }
  /# php -- END cPanel-generated handler/ { if (!inside) { broken = 1; exit }; print; inside = 0 }
  inside
  END { exit broken || inside }
' "$server_file") || fail "BEGIN and END of the cPanel PHP handler don't pair up in the server's .htaccess"

if [ -n "$block" ]; then
  printf '\n%s\n' "$block" >> "$build_file"
fi
