#!/bin/bash
set -e

# This hook tracks tool usage and can be extended to suggest skills based on file edits

# Read input from stdin
input=$(cat)

# Extract tool name and file path from input
tool_name=$(echo "$input" | jq -r '.toolName // empty')
file_path=$(echo "$input" | jq -r '.parameters.file_path // empty')

# Only process Edit, MultiEdit, and Write operations
if [[ ! "$tool_name" =~ ^(Edit|MultiEdit|Write)$ ]]; then
  exit 0
fi

# Skip if no file path
if [[ -z "$file_path" || "$file_path" == "null" ]]; then
  exit 0
fi

# Create cache directory if it doesn't exist
cache_dir=".claude/cache"
mkdir -p "$cache_dir"

# Log the edited file
log_file="$cache_dir/edited-files.log"
timestamp=$(date -u +"%Y-%m-%dT%H:%M:%SZ")
echo "$timestamp | $tool_name | $file_path" >> "$log_file"

# Check file extension and suggest relevant skills
file_ext="${file_path##*.}"

case "$file_ext" in
  md)
    # Check if it's a SKILL.md file
    if [[ "$file_path" == *"SKILL.md" ]]; then
      echo "💡 Working on a SKILL.md file? Consider using the 'skill-creator' skill for best practices."
    fi
    ;;
  docx|doc)
    echo "💡 Editing Word documents? The 'docx' skill can help with tracked changes and formatting."
    ;;
  pdf)
    echo "💡 Working with PDFs? The 'pdf' skill can help with extraction, merging, and manipulation."
    ;;
  pptx|ppt)
    echo "💡 Creating presentations? The 'pptx' skill can help generate slides with charts and layouts."
    ;;
  xlsx|xls)
    echo "💡 Working with spreadsheets? The 'xlsx' skill can help with formulas and data analysis."
    ;;
  ts|tsx|js|jsx)
    if [[ "$file_path" == *"artifact"* ]]; then
      echo "💡 Building artifacts? The 'artifacts-builder' skill can help with React, Tailwind, and shadcn/ui."
    elif [[ "$file_path" == *"mcp"* ]]; then
      echo "💡 Building MCP servers? The 'mcp-builder' skill can guide you through the process."
    elif [[ "$file_path" == *".spec."* || "$file_path" == *".test."* ]]; then
      echo "💡 Writing tests? The 'webapp-testing' skill can help with Playwright and E2E testing."
    fi
    ;;
  py)
    if [[ "$file_path" == *"gif"* ]]; then
      echo "💡 Creating GIFs? The 'slack-gif-creator' skill can help with animated GIF creation."
    fi
    ;;
esac

exit 0
