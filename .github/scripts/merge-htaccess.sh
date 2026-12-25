#!/usr/bin/env bash
# cPanel keeps its own settings, such as the PHP version, in the server's `.htaccess`.
# Turns the build's `.htaccess` into the server's one with new rules of the site: they are between two markers at the
# end, and everything else stays as it is. Fails if the result could break the site.
# Never prints the server's file, because logs are public.
#
# Usage: merge-htaccess.sh <copy of the server's .htaccess> <build's .htaccess>
set -euo pipefail

server_file=$1
build_file=$2

fail() {
  echo "::error::$1. Nothing was changed on the server."
  exit 1
}

[ -s "$build_file" ] || fail "$build_file is missing or empty"
! grep -qE '(BEGIN|END) +cPanel-generated|# (BEGIN|END) pib\.edu\.ua rules$' "$build_file" || fail "$build_file has markers that belong only to the server's .htaccess"
[ ! -L "$server_file" ] || fail "The server's .htaccess is a symlink, and deploy would replace it with a file"

kept=
# The server may have no `.htaccess` yet
if [ -e "$server_file" ]; then
  # Without the site's markers, everything outside cPanel's blocks is an old copy of the site's rules
  kept=$(awk '
    {
      line = $0
      gsub(/[ \t\r]+/, " ", line)
      gsub(/^ | $/, "", line)
      is_marker = line ~ /^#.*(BEGIN|END) cPanel-generated/ || line ~ /^# (BEGIN|END) pib\.edu\.ua rules$/
      name = line
      sub(/.*(BEGIN|END) /, "", name)
      sub(/ ?,.*/, "", name)
    }
    is_marker && line ~ /BEGIN / { if (block) broken = 1; block = name }
    block ~ /^pib/ { has_rules = 1 }
    block !~ /^pib/ { outside = outside $0 "\n" }
    block ~ /^cPanel/ { generated = generated $0 "\n" }
    is_marker && line ~ /END / { if (block != name) broken = 1; block = "" }
    END {
      if (broken || block) exit 1
      printf "%s", has_rules ? outside : generated
    }
  ' "$server_file") || fail "BEGIN and END of cPanel's blocks or the site's rules don't pair up in the server's .htaccess"
fi

rules=$(cat "$build_file")
{
  [ -z "$kept" ] || printf '%s\n\n' "$kept"
  echo '# BEGIN pib.edu.ua rules'
  echo '# Every deploy replaces them. Edit public/.htaccess in the repository instead'
  printf '%s\n' "$rules"
  echo '# END pib.edu.ua rules'
} > "$build_file"
