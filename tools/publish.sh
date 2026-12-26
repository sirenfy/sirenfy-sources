#!/usr/bin/env bash
set -euo pipefail
repo=${GITHUB_REPOSITORY:?}
sha=$(git rev-parse HEAD)
work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT
base=()
previous=()
refs=$(git ls-remote --heads origin refs/heads/sources)
if [[ -n "$refs" ]]; then
  git fetch --no-tags origin refs/heads/sources
  parent=$(git rev-parse FETCH_HEAD)
  git show "$parent:index.json" > "$work/old.json"
  previous=("$work/old.json")
  base=(-p "$parent")
fi
node tools/build.mjs "$repo" "$sha" "$work/index.json" "${previous[@]}"
blob=$(git hash-object -w "$work/index.json")
tree=$(printf '100644 blob %s\tindex.json\n' "$blob" | git mktree)
commit=$(git -c user.name='github-actions[bot]' -c user.email='41898282+github-actions[bot]@users.noreply.github.com' commit-tree "$tree" "${base[@]}" -m "Publish $sha")
git push origin "$commit:refs/heads/sources"
echo "https://raw.githubusercontent.com/$repo/sources/index.json"
