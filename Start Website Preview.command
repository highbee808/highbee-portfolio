#!/bin/bash
# Double-click this file to preview your portfolio locally.
# It starts the dev server and opens your browser automatically.

cd "$(dirname "$0")"

# Make sure node/npm can be found regardless of how they were installed
export PATH="/opt/homebrew/bin:/usr/local/bin:$PATH"
if [ -s "$HOME/.nvm/nvm.sh" ]; then
  export NVM_DIR="$HOME/.nvm"
  . "$NVM_DIR/nvm.sh"
fi

echo ""
echo "  Starting your portfolio preview…"
echo "  The first start can take a minute — your browser will open automatically."
echo ""
echo "  When you're done looking, just close this window to stop the server."
echo ""

# Open the browser once the server is likely up
( sleep 8 && open "http://localhost:3000" ) &

npm run dev
