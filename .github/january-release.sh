#!/usr/bin/env bash
set -euo pipefail
trap 'echo "::error::January release stopped at line $LINENO"' ERR
repo=ajreeves/wwwandrewwww
[[ "$GITHUB_REPOSITORY" == "$repo" && "$EXPECTED_HEAD" =~ ^[0-9a-f]{40}$ ]]
api="repos/$repo"
launch=1798783200 # 2027-01-01 00:00 America/Chicago
case "$GITHUB_EVENT_NAME" in
  schedule)
    now=$(date +%s)
    if (( now < launch - 1200 || now >= launch + 86400 )); then
      echo 'Outside the January 2027 release window.'
      exit 0
    fi
    if (( now < launch )); then sleep "$((launch - now))"; fi ;;
  workflow_dispatch) echo 'Read-only rehearsal' ;;
  *) exit 1 ;;
esac

# Never check out or run code from the pull request with a write token.
for attempt in {1..6}; do
  pr=$(gh api "$api/pulls/7")
  if jq -e '.merged or .mergeable != null' <<<"$pr" >/dev/null; then break; fi
  sleep 5
done
jq -e --arg sha "$EXPECTED_HEAD" --arg repo "$repo" '
  .head.sha == $sha and .head.repo.full_name == $repo and
  .head.ref == "codex/jan-2027-chair-preview" and .base.ref == "master"
' <<<"$pr" >/dev/null

verify_site() {
  python3 - "$1" <<'PY'
import hashlib, json, re, sys
from urllib.request import urlopen

preview = sys.argv[1] == 'preview'
origin = 'https://deploy-preview-7--andrew-reeves.netlify.app' if preview else 'https://andrewreeves.org'
title = 'Edward Mallinckrodt Distinguished University Professor'

def fetch(path):
    with urlopen(origin + path, timeout=15) as response:
        if response.status != 200 or response.url != origin + path:
            raise ValueError('Unexpected response for ' + path)
        if not preview and 'noindex' in response.headers.get('X-Robots-Tag', '').lower():
            raise ValueError('Production indexing disabled')
        return response.read()

for path in ['/', '/about/', '/contact/']:
    page = fetch(path).decode()
    body = page.split('<body', 1)[-1]
    visible = re.sub(r'<[^>]*>', ' ', re.sub(r'<script\b.*?</script>', '', body, flags=re.S))
    if title not in ' '.join(visible.split()) or ('noindex' in page.lower()) != preview:
        raise ValueError('Check title or indexing on ' + path)
    if path == '/':
        data = [json.loads(s) for s in re.findall(r'<script[^>]*type="application/ld\+json"[^>]*>(.*?)</script>', page, re.S)]
        if 'narrative-appointments' not in body or not any(
            p.get('@type') == 'Person' and title in p.get('jobTitle', []) for p in data if isinstance(p, dict)
        ):
            raise ValueError('Homepage appointments or Person metadata missing')
if hashlib.sha256(fetch('/reevescv.pdf')).hexdigest() != '6b8c0f274a3cf40ce75e6d4840164870ad72c083fd286935bfc5509856584c24':
    raise ValueError('Unexpected CV revision')
print('Verified title, appointments, metadata, indexing and CV at', origin)
PY
}

if ! jq -e '.merged' <<<"$pr" >/dev/null; then
  jq -e '.state == "open" and (.draft | not) and .auto_merge == null and
    .mergeable and .mergeable_state == "clean"' <<<"$pr" >/dev/null
  gh api "$api/compare/master...$EXPECTED_HEAD" --jq '.behind_by' | grep -Fx 0
  gh api "$api/commits/$EXPECTED_HEAD/check-runs" | jq -e '
    [.check_runs[] | select(.app.id == 15368 and .conclusion == "success") | .name]
    | contains(["Build and validate", "Dependency audit"])'
  gh api "$api/commits/$EXPECTED_HEAD/status" | jq -e '
    any(.statuses[]; .context == "netlify/andrew-reeves/deploy-preview" and .state == "success")'
  verify_site preview
  if [[ "$GITHUB_EVENT_NAME" == workflow_dispatch ]]; then
    echo "Rehearsal passed for $EXPECTED_HEAD. No changes made."
    exit 0
  fi
  now=$(date +%s)
  [[ "$GITHUB_EVENT_NAME" == schedule && $now -ge $launch && $now -lt $((launch + 86400)) ]]
  gh api --method PUT "$api/pulls/7/merge" -f sha="$EXPECTED_HEAD" -f merge_method=squash --jq .merged | grep -Fx true
fi

# Netlify publishes asynchronously. Retries after a merge only verify production.
for attempt in {1..30}; do
  if verify_site production; then
    if [[ "$GITHUB_EVENT_NAME" == schedule ]]; then echo 'published=true' >> "$GITHUB_OUTPUT"; fi
    exit 0
  fi
  sleep 20
done
echo '::error::Production verification failed. Leave dependency auto-merge paused.'
exit 1
