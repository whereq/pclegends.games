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
#   From a feature branch — any work still in the working tree is committed
#   on the branch with the message given here, then the branch is squash-
#   merged into a single commit on `main`, tagged and pushed. The branch does
#   not have to be rebased: if `main` has moved on since it was cut, the
#   squash merges the two, and only a real conflict stops the release (main
#   is put back as it was, and the branch keeps its commit).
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

# The first N lines of a text, without a pipe into `head`.
#
# `git status --short | head -20` is the obvious way to write it, and under
# `pipefail` it is a trap: once `head` has its 20 lines it exits, the writer
# is killed by SIGPIPE (exit 141) when it has more than a pipe-buffer left to
# write, the pipeline fails, and `set -e` ends the release without a word —
# right after the list, before the prompt. It only bites a big release (a
# regenerated catalogue is ~1,900 files), which is how it went unseen.
first_lines() {
  sed -n "1,${1}p" <<< "$2"
}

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
  if ! git show-ref --verify --quiet "refs/heads/$SRC"; then
    echo "release: no such branch: $SRC" >&2
    exit 1
  fi
  # Work in progress is committed on the branch it was made on. If -b names
  # another branch, the pending work is not that branch's, and it is not
  # guessed at.
  if [[ -n "$(git status --porcelain)" && "$(git rev-parse --abbrev-ref HEAD)" != "$SRC" ]]; then
    echo "release: the working tree has changes on $(git rev-parse --abbrev-ref HEAD), not on $SRC —" >&2
    echo "         run this from $SRC, or commit or stash them first" >&2
    git status --short >&2
    exit 1
  fi
fi

echo "release: fetching origin…"
git fetch --quiet --prune origin

# ── main against origin/main ──────────────────────────────────────────────
# Behind is fine — it is fast-forwarded. Ahead is fine: those commits are
# pushed with the release (in branch mode the confirm lists them, since they
# land beside the squash rather than in it). Diverged is not: the two
# histories have to be reconciled by a human first.
#
# Nothing is checked out yet: in branch mode the pending work is still in the
# working tree, and it is committed only once the release is confirmed.
MAIN_AHEAD=0
if git merge-base --is-ancestor "$MAIN" "origin/$MAIN"; then
  MAIN_BASE="origin/$MAIN"          # behind or equal: main becomes origin/main
elif git merge-base --is-ancestor "origin/$MAIN" "$MAIN"; then
  MAIN_BASE="$MAIN"                 # ahead: those commits ship too
  MAIN_AHEAD="$(git rev-list --count "origin/$MAIN..$MAIN")"
else
  echo "release: local $MAIN and origin/$MAIN have diverged — reconcile before releasing" >&2
  exit 1
fi

# In main mode main is already checked out: bring it up to origin now. The
# work in the working tree rides along, as it always has.
if [[ "$FROM_MAIN" -eq 1 && "$MAIN_BASE" == "origin/$MAIN" ]]; then
  git merge --ff-only --quiet "origin/$MAIN" || true
fi

# What origin has now, before this release adds anything to it. Compared at
# the end to tell a release that carries a new commit from one that does not.
ORIGIN_SHA="$(git rev-parse "origin/$MAIN")"

# ── what is about to be released ──────────────────────────────────────────
PENDING="$(git status --porcelain | wc -l | tr -d ' ')"

if [[ "$FROM_MAIN" -eq 0 ]]; then
  N_COMMITS="$(git rev-list --count "$MAIN_BASE..$SRC")"
  if [[ "$N_COMMITS" -eq 0 && "$PENDING" -eq 0 ]]; then
    echo "release: $SRC has nothing beyond $MAIN — nothing to release" >&2
    exit 1
  fi
  # A branch cut before main moved on is merged, not refused.
  SRC_BEHIND=0
  if ! git merge-base --is-ancestor "$MAIN_BASE" "$SRC"; then
    SRC_BEHIND="$(git rev-list --count "$SRC..$MAIN_BASE")"
  fi
fi

# ── tag ───────────────────────────────────────────────────────────────────
if [[ -n "${RELEASE_TAG:-}" ]]; then
  TAG="$RELEASE_TAG"
else
  TAGS="$(git tag -l 'v[0-9]*.[0-9]*.[0-9]*.[0-9]*' --sort=-v:refname)"
  LATEST="$(sed -n '1p' <<< "$TAGS")"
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
    first_lines 20 "$(git status --short)"
    if [[ "$PENDING" -gt 20 ]]; then
      echo "  ... and $(($PENDING - 20)) more"
    fi
  else
    echo "  commit  : nothing pending — main is already committed"
  fi
else
  echo "  release $SRC  ->  $MAIN"
  if [[ "$PENDING" -gt 0 ]]; then
    echo "  commit  : $PENDING file(s) in the working tree, on $SRC first"
    first_lines 20 "$(git status --short)"
    if [[ "$PENDING" -gt 20 ]]; then
      echo "  ... and $(($PENDING - 20)) more"
    fi
  fi
  echo "  squash  : $N_COMMITS commit(s)$([[ "$PENDING" -gt 0 ]] && echo " + the one above") into one"
  if [[ "$SRC_BEHIND" -gt 0 ]]; then
    echo "  merge   : $SRC is $SRC_BEHIND commit(s) behind $MAIN — merged in the squash"
  fi
  if [[ "$MAIN_AHEAD" -gt 0 ]]; then
    echo "  also    : $MAIN_AHEAD commit(s) on local $MAIN not yet on origin ship with it:"
    first_lines 10 "$(git log --oneline "origin/$MAIN..$MAIN")" | sed 's/^/            /'
  fi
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
  # 1. The pending work becomes a commit on the branch it was made on.
  if [[ "$PENDING" -gt 0 ]]; then
    git add -A
    git commit --quiet -m "$MSG"
    echo "release: committed $PENDING file(s) on $SRC — $(git rev-parse --short HEAD)"
  fi

  # 2. main, brought up to origin/main where it was behind.
  git checkout --quiet "$MAIN"
  if [[ "$MAIN_BASE" == "origin/$MAIN" ]]; then
    git merge --ff-only --quiet "origin/$MAIN"
  fi
  MAIN_BEFORE="$(git rev-parse HEAD)"

  # 3. The branch squashed in as one commit. A branch behind main is merged
  #    here; a real conflict puts main back as it was and stops.
  if ! git merge --squash "$SRC" >/dev/null 2>&1; then
    echo "release: $SRC does not merge cleanly into $MAIN — conflicts in:" >&2
    git diff --name-only --diff-filter=U >&2 || true
    git reset --quiet --hard "$MAIN_BEFORE"
    git checkout --quiet "$SRC"
    echo "release: $MAIN is untouched; resolve with  git merge $MAIN  on $SRC, then run this again" >&2
    exit 1
  fi
  if git diff --cached --quiet; then
    echo "release: $SRC changes nothing on $MAIN — nothing to release" >&2
    git checkout --quiet "$SRC"
    exit 1
  fi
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
