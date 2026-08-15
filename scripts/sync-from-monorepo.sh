#!/usr/bin/env bash
# Rebuild the pet in the deepseek-harness monorepo and copy the built
# artifacts into this standalone repo. Run from the repo root.
#
#   DSH_ROOT=/path/to/deepseek-harness bash scripts/sync-from-monorepo.sh
#
# Why this exists: the client bundle is built by the monorepo's tsdown client
# preset (which stamps the plugin id), and the host half is compiled by tsc +
# tsdown. This standalone repo ships the built lib/ so `dsh plugin add` needs
# no build permission; when you change the pet, rebuild in the monorepo and
# re-sync.
set -euo pipefail

DSH_ROOT="${DSH_ROOT:?set DSH_ROOT to the deepseek-harness checkout}"
PKG_NAME="@978655242/dsh-pet"

# 1) client bundle (browser half) — the preset stamps the id at build time.
( cd "$DSH_ROOT" && pnpm --filter @deepseek-ai/dsh-client-ui-pet run bundle )

# 2) host half is already a self-contained lib/index.js; copy it verbatim.
cp "$DSH_ROOT/packages/host/pet-status/lib/index.js" lib/index.js

# 3) copy the client bundle and rename the plugin id (ModuleLoader id + JSDoc).
sed "s/@deepseek-ai\/dsh-client-ui-pet/${PKG_NAME//\//\\/}/g" \
  "$DSH_ROOT/packages/client/ui-pet/lib/client.js" > lib/client.js

# 4) source mirror (reference only).
cp "$DSH_ROOT/packages/host/pet-status/src/index.ts" src/index.ts
cp "$DSH_ROOT/packages/host/pet-status/src/types.ts" src/types.ts
cp "$DSH_ROOT/packages/client/ui-pet/src/client/index.ts" src/client/index.ts
cp "$DSH_ROOT/packages/client/ui-pet/src/client/Pet.tsx" src/client/Pet.tsx
cp "$DSH_ROOT/packages/client/ui-pet/src/client/pet.css.ts" src/client/pet.css.ts
cp "$DSH_ROOT/packages/client/ui-pet/src/client/speak.ts" src/client/speak.ts

echo "synced. verify: grep -n 'id: \"$PKG_NAME\"' lib/client.js"
