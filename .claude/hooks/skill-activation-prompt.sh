#!/bin/bash
set -e

# Navigate to hooks directory
cd "$(dirname "$0")"

# Run the TypeScript hook using npx tsx
cat | npx tsx skill-activation-prompt.ts
