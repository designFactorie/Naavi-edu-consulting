#!/bin/zsh
export PATH="/opt/homebrew/bin:/usr/local/bin:$PATH"
cd "${0:A:h}" || exit 1
set -o pipefail
start_website() {
  if [[ ! -x node_modules/.bin/vite ]]; then
    echo "Installing dependencies. Please keep this window open."
    npm ci --include=dev --no-audit --no-fund || return 1
  fi
  echo "Starting the site. Keep this window open while browsing."
  npm run dev -- --host 127.0.0.1 --open /NDRKTTA3/
}
if ! start_website 2>&1 | tee website-start.log; then
  echo "Startup stopped. Details are in website-start.log in the project folder."
  read -r "?Press Return to close."
  exit 1
fi
