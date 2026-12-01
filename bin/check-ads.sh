#!/usr/bin/env bash
#
# check-ads.sh — is the AdSense inventory actually filling?
#
# The tag being correct is only half the story. The loader can sit in every
# page, the publisher id can be right, the unit can render and request an ad
# — and Google still serve nothing, because the account is not approved, the
# consent message is not covering the visitor, or the request is being
# refused for a policy reason. This script asks the question the other way
# round: it loads the live pages in a real browser, scrolls each unit into
# view the way a reader would, waits for Google to answer, and reads back
# what it said:
#
#   data-ad-status="filled"     the unit got a creative
#   data-ad-status="unfilled"   Google took the request and served nothing
#
# Every unit unfilled is what an unapproved site looks like from out here.
#
# The work is done by bin/check-ads.mjs, which drives Chrome over the
# DevTools protocol. The publisher id and the slot ids are read out of
# src/data/adsense.ts, so neither file has to be edited when a unit is
# replaced.
#
# Usage:
#   bin/check-ads.sh                       # check the live site
#   bin/check-ads.sh --url https://host/   # check another origin
#   bin/check-ads.sh --chrome /path/to/chrome
#
# Exit codes:
#   0  every unit filled
#   1  a unit is missing, unanswered or unfilled — the ads are not serving
#   2  the check could not run (no browser, no network)
#
set -euo pipefail

# The repo is found from this script's own location, so the check can be run
# from anywhere.
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REPO_ROOT="$(git -C "$SCRIPT_DIR" rev-parse --show-toplevel 2>/dev/null)" || { echo "check-ads: not in a git repo" >&2; exit 2; }
cd "$REPO_ROOT"

# The long flags are the ones people type, so they are translated into the
# short ones getopts understands.
ARGS=()
while [[ $# -gt 0 ]]; do
  case "$1" in
    --url) ARGS+=(-u "${2:-}"); shift 2 ;;
    --url=*) ARGS+=(-u "${1#*=}"); shift ;;
    --chrome) ARGS+=(-c "${2:-}"); shift 2 ;;
    --chrome=*) ARGS+=(-c "${1#*=}"); shift ;;
    *) ARGS+=("$1"); shift ;;
  esac
done
set -- "${ARGS[@]}"

while getopts ":u:c:h" opt; do
  case "$opt" in
    u) export ADSENSE_BASE="${OPTARG%/}" ;;
    c) export ADSENSE_CHROME="$OPTARG" ;;
    h) sed -n '2,33p' "$0"; exit 0 ;;
    :) echo "check-ads: -$OPTARG needs a value" >&2; exit 2 ;;
    \?) echo "check-ads: unknown flag -$OPTARG" >&2; exit 2 ;;
  esac
done

command -v node >/dev/null 2>&1 || { echo "check-ads: node is not installed" >&2; exit 2; }

# The driver talks to Chrome over the DevTools protocol, which needs the
# WebSocket client that node grew in v22.
NODE_MAJOR="$(node -p 'process.versions.node.split(".")[0]')"
if [[ "$NODE_MAJOR" -lt 22 ]]; then
  echo "check-ads: node $NODE_MAJOR is too old — the driver needs node 22 or newer" >&2
  exit 2
fi

exec node bin/check-ads.mjs
