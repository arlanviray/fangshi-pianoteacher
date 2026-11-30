#!/usr/bin/env bash
# Prints a fingerprint of everything published in Contentful. It changes whenever an
# entry or image is published, so the daily deploy can skip days with no edits.
set -euo pipefail

api="https://cdn.contentful.com/spaces/$CONTENTFUL_SPACE_ID"
for type in entries assets; do
  curl -fsS "$api/$type?access_token=$CONTENTFUL_ACCESS_TOKEN&limit=1000&order=sys.id"
done | sha256sum | cut -d' ' -f1
