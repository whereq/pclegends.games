#!/usr/bin/env bash
#
# release.sh — cut a release of pclegends.games.
#
# For this repo a release IS a deploy. The site is served by Cloudflare Workers,
# which builds on every push to `main` (npm run build -> npx wrangler deploy,
# per wrangler.jsonc) and serves the ~1,898 game routes. So a release is just
#
#     squash the work into one commit on main  ->  tag it  ->  push
#
# and the push to `main` is what deploys. There is no server step.
#
# Usage:
#   bin/release.sh -m "feat(redesign): the DOS terminal redesign"
#   bin/release.sh -m "fix: ..." -b feat/some-branch     # release a named branch
#   bin/release.sh -m "Add A-DOS google play"             # release from main
#   bin/release.sh -m "..." -y                            # skip the confirm prompt
#   RELEASE_TAG=v1.1.0.0 bin/release.sh -m "..."          # pin the tag
#
# Two ways to release, and both end in the same place:
#
#   From a feature branch — the branch is squashed into a single commit on
#   `main`, tagged and pushed. The working tree must be clean.
#
#   From `main` — what is on `main` is what ships. Any work still sitting in
#   the working tree is committed with the message given here, `main` is
#   tagged, and both are pushed. This is the flow when the site is worked on
#   directly: edit, run this, and the push is the deploy.
#
# Run it from (or point it at) the branch you want to release. The tag is
# v{major}.{minor}.{patch}.{build} — the build number auto-increments from the
# latest tag unless RELEASE_TAG pins it.
#
set -euo pipefail

# ── args ──────────────────────────────────────────────────────────────────
MSG=""
SRC=""
ASSUME_YES=0
while getopts ":m:b:yh" opt; do
  case "$opt" in
    m) MSG="$OPTARG" ;;
    b) SRC="$OPTARG" ;;
    y) ASSUME_YES=1 ;;
    h) sed -n '2,40p' "$0"; exit 0 ;;
    :) echo "release: -$OPTARG needs a value" >&2; exit 2 ;;
    \?) echo "release: unknown flag $opt" >&2; exit 2 ;;
  esac
done

REPO_ROOT="$(git rev-parse --show-toplevel 2>/dev/null)" || { echo "release: not in a git repo" >&2; exit 1; }
cd "$REPO_ROOT"

MAIN="main"
[[ -z "$SRC" ]] && SRC="$(git rev-parse --abbrev-ref HEAD)"

# ── preconditions ─────────────────────────────────────────────────────────
if [[ -z "$MSG" ]]; then
  echo "release: a commit message is required  (-m \"...\")" >&2
  exit 2
fi

FROM_MAIN=0
[[ "$SRC" == "$MAIN" ]] && FROM_MAIN=1

if [[ "$FROM_MAIN" -eq 1 ]]; then
  # Releasing from main. Work in progress is expected here: it is committed
  # below, with the message given. Only a branch we cannot switch to is a
  # problem.
  if [[ "$(git rev-parse --abbrev-ref HEAD)" != "$MAIN" ]]; then
    if ! git checkout --quiet "$MAIN"; then
      echo "release: cannot switch to $MAIN with local changes — commit or stash them first" >&2
      exit 1
    fi
  fi
else
  if [[ -n "$(git status --porcelain)" ]]; then
    echo "release: working tree is not clean — commit or stash first" >&2
    git status --short >&2
    exit 1
  fi
  if ! git show-ref --verify --quiet "refs/heads/$SRC"; then
    echo "release: no such branch: $SRC" >&2
    exit 1
  fi
fi

echo "release: fetching origin…"
git fetch --quiet --prune origin

# ── main has to be a fast-forward of origin/main ──────────────────────────
# Behind is fine — it is fast-forwarded. Ahead is fine in main mode: those
# commits are what the release pushes. Diverged is not: the two histories have
# to be reconciled by a human first.
if [[ "$FROM_MAIN" -eq 0 ]]; then
  # The squash is applied to main, so that is where the checkout belongs.
  git checkout --quiet "$MAIN"
fi

if git merge-base --is-ancestor "$MAIN" "origin/$MAIN"; then
  # Local main is behind origin/main (or equal) — fast-forward it.
  git merge --ff-only --quiet "origin/$MAIN" || true
elif git merge-base --is-ancestor "origin/$MAIN" "$MAIN"; then
  # Local main is ahead of origin/main. In main mode those commits are what
  # this release pushes; in branch mode they would land outside the squash.
  if [[ "$FROM_MAIN" -eq 0 ]]; then
    echo "release: local $MAIN has commits origin/$MAIN does not — reconcile before releasing" >&2
    git checkout --quiet "$SRC"
    exit 1
  fi
else
  echo "release: local $MAIN and origin/$MAIN have diverged — reconcile before releasing" >&2
  if [[ "$FROM_MAIN" -eq 0 ]]; then
    git checkout --quiet "$SRC"
  fi
  exit 1
fi

# What origin has now, before this release adds anything to it. Compared at
# the end to tell a release that carries a new commit from one that does not.
ORIGIN_SHA="$(git rev-parse "origin/$MAIN")"

if [[ "$FROM_MAIN" -eq 0 ]]; then
  # The source branch must contain everything on main, so the squash applies cleanly.
  if ! git merge-base --is-ancestor "$MAIN" "$SRC"; then
    echo "release: $SRC is behind $MAIN — rebase it first:  git checkout $SRC && git rebase $MAIN" >&2
    exit 1
  fi

  N_COMMITS="$(git rev-list --count "$MAIN..$SRC")"
  if [[ "$N_COMMITS" -eq 0 ]]; then
    echo "release: $SRC has no commits beyond $MAIN — nothing to release" >&2
    exit 1
  fi
fi

# ── what is about to be released ──────────────────────────────────────────
PENDING=0
if [[ "$FROM_MAIN" -eq 1 ]]; then
  PENDING="$(git status --porcelain | wc -l | tr -d ' ')"
fi

# ── tag ───────────────────────────────────────────────────────────────────
if [[ -n "${RELEASE_TAG:-}" ]]; then
  TAG="$RELEASE_TAG"
else
  LATEST="$(git tag -l 'v[0-9]*.[0-9]*.[0-9]*.[0-9]*' --sort=-v:refname | head -1)"
  if [[ -z "$LATEST" ]]; then
    TAG="v1.0.0.0"
  else
    IFS='.' read -r A B C D <<< "${LATEST#v}"
    TAG="v${A}.${B}.${C}.$((D + 1))"
  fi
fi
if git rev-parse -q --verify "refs/tags/$TAG" >/dev/null; then
  echo "release: tag $TAG already exists — pin a new one with RELEASE_TAG=vX.Y.Z.A" >&2
  exit 1
fi

# ── confirm ───────────────────────────────────────────────────────────────
echo
if [[ "$FROM_MAIN" -eq 1 ]]; then
  echo "  release $MAIN  (from $MAIN)"
  if [[ "$PENDING" -gt 0 ]]; then
    echo "  commit  : $PENDING file(s) in the working tree"
    echo "  message : $MSG"
    # Show what is about to be committed — it is all of it.
    git status --short | head -20
    if [[ "$PENDING" -gt 20 ]]; then
      echo "  ... and $(($PENDING - 20)) more"
    fi
  else
    echo "  commit  : nothing pending — main is already committed"
  fi
else
  echo "  release $SRC  ->  $MAIN"
  echo "  squash  : $N_COMMITS commit(s) into one"
  echo "  message : $MSG"
fi
echo "  tag     : $TAG"
echo "  deploy  : push to $MAIN triggers the Cloudflare Workers build"
echo
if [[ "$ASSUME_YES" -ne 1 ]]; then
  read -r -p "Proceed? [y/N] " reply
  if [[ ! "$reply" =~ ^[Yy]$ ]]; then
    echo "release: aborted"
    exit 0
  fi
fi

# ── commit, tag, push ─────────────────────────────────────────────────────
if [[ "$FROM_MAIN" -eq 1 ]]; then
  # Whatever is in the working tree is what ships, committed with the message
  # that was given.
  if [[ "$PENDING" -gt 0 ]]; then
    git add -A
    git commit --quiet -m "$MSG"
    echo "release: committed $PENDING file(s) on $MAIN — $(git rev-parse --short HEAD)"
  fi
else
  # Already on main. Squash the branch's tree in and commit it as one.
  git merge --squash "$SRC"
  git commit --quiet -m "$MSG"
fi

git tag -a "$TAG" -m "$MSG"

echo "release: pushing $MAIN and $TAG…"
git push --quiet origin "$MAIN"
git push --quiet origin "$TAG"

if [[ "$FROM_MAIN" -eq 0 ]] && command -v gh >/dev/null 2>&1; then
  # Close the branch's PR if one is open — a local squash-merge does not auto-close it.
  PR="$(gh pr list --head "$SRC" --state open --json number --jq '.[0].number' 2>/dev/null || true)"
  if [[ -n "$PR" ]]; then
    gh pr comment "$PR" --body "Released to \`$MAIN\` as $TAG via bin/release.sh (squash-merged locally)." >/dev/null 2>&1 || true
    gh pr close "$PR" >/dev/null 2>&1 || true
    echo "release: closed PR #$PR"
  fi
fi

echo
echo "release: $TAG is on $MAIN and pushed."
if [[ "$(git rev-parse "$MAIN")" == "$ORIGIN_SHA" ]]; then
  echo "release: $MAIN carries no new commit — Cloudflare will not rebuild from this push."
  echo "release: for a fresh build of what is already deployed, use the dashboard:"
  echo "  Workers & Pages -> pclegends-games -> Deployments -> Retry"
else
  echo "release: Cloudflare is building it now — watch at"
  echo "  Workers & Pages -> pclegends-games -> Deployments"
  echo "  (it serves https://pclegends.games/ when the build finishes)"
fi
echo "release: done."
