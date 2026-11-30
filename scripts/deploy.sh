#!/usr/bin/env bash
# Uploads the static build in out/ to fangshi.co.uk on IONOS over SFTP.
# Folders and assets go first and the HTML pages last, so a visitor never gets a
# page whose scripts aren't uploaded yet. Old files on the server are left alone.
#
# Usage: scripts/deploy.sh <ssh-key-file>
set -euo pipefail

# full path, since the upload runs from inside out/
key="$(cd "$(dirname "$1")" && pwd)/$(basename "$1")"
host=u117099941@access1013273729.webspace-data.io
root=/_lifangviray/fangshi-onlinemandarin

cd "$(dirname "$0")/../out"
{
  for dir in */; do echo "put -r ${dir%/} $root/"; done
  for file in $(find . -maxdepth 1 -type f ! -name '*.html' | sed 's|^\./||'); do
    echo "put $file $root/$file"
  done
  for file in *.html; do echo "put $file $root/$file"; done
} | sftp -q -b - -o BatchMode=yes -o IdentitiesOnly=yes -i "$key" "$host"
