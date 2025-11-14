# Auto-Activating Skills via Hooks

This directory contains the infrastructure for automatically activating skills based on user prompts and file context in Claude Code.

## Overview

The auto-activation system uses **hooks** and **skill rules** to intelligently suggest relevant skills when you need them, without requiring manual activation.

### How It Works

1. **User submits a prompt** → `skill-activation-prompt` hook analyzes it
2. **Hook checks skill-rules.json** → Matches keywords and intent patterns
3. **Relevant skills are suggested** → Claude is reminded to activate them
4. **File edits trigger suggestions** → `post-tool-use-tracker` monitors file operations

## Directory Structure

```
.claude/
├── README.md                          # This file
├── hooks/                             # Hook implementations
│   ├── skill-activation-prompt.sh     # Shell wrapper for activation hook
│   ├── skill-activation-prompt.ts     # TypeScript implementation
│   ├── skill-activation-prompt.json   # Hook metadata (UserPromptSubmit)
│   ├── post-tool-use-tracker.sh       # File edit tracking hook
│   └── post-tool-use-tracker.json     # Hook metadata (PostToolUse)
├── skills/                            # Skill configurations
│   └── skill-rules.json               # Skill activation rules
└── cache/                             # Runtime cache (auto-generated)
    └── edited-files.log               # Edit history log
```

## Components

### 1. Hooks

#### skill-activation-prompt (UserPromptSubmit)

**Purpose**: Analyzes every user prompt and suggests relevant skills before Claude responds.

**Trigger**: Runs automatically on every user message submission.

**Implementation**:
- Shell wrapper: `skill-activation-prompt.sh`
- TypeScript logic: `skill-activation-prompt.ts`
- Reads: `.claude/skills/skill-rules.json`

**Example Output**:
```
═══════════════════════════════════════════════════════════════
🎯 RELEVANT SKILLS DETECTED
═══════════════════════════════════════════════════════════════

🟡 HIGH PRIORITY:
  • skill-creator
    Reason: keyword match, intent pattern: (create|build|make).*?skill

───────────────────────────────────────────────────────────────
💡 TIP: Use the Skill tool to activate these skills BEFORE responding
       Example: Skill tool with command: "skill-creator"
═══════════════════════════════════════════════════════════════
```

#### post-tool-use-tracker (PostToolUse)

**Purpose**: Monitors file edit operations and suggests skills based on file types and patterns.

**Trigger**: Runs after Edit, MultiEdit, and Write tool operations succeed.

**Implementation**:
- Bash script: `post-tool-use-tracker.sh`
- Logs edits to: `.claude/cache/edited-files.log`

**File Extension Triggers**:
- `.docx`, `.doc` → Suggests `docx` skill
- `.pdf` → Suggests `pdf` skill
- `.pptx`, `.ppt` → Suggests `pptx` skill
- `.xlsx`, `.xls` → Suggests `xlsx` skill
- `SKILL.md` → Suggests `skill-creator` skill
- `.ts`, `.tsx` with "artifact" in path → Suggests `artifacts-builder` skill
- `.ts`, `.tsx` with "mcp" in path → Suggests `mcp-builder` skill
- `.spec.ts`, `.test.ts` → Suggests `webapp-testing` skill

### 2. Skill Rules Configuration

**File**: `.claude/skills/skill-rules.json`

**Structure**:
```json
{
  "skills": [
    {
      "name": "skill-creator",
      "ruleType": "suggest",
      "enforcementLevel": "high",
      "promptTriggers": {
        "keywords": ["create skill", "new skill", "skill system"],
        "intentPatterns": ["(create|build|make).*?skill"]
      },
      "fileTriggers": {
        "pathPatterns": ["**/SKILL.md"],
        "contentPatterns": ["^---\\nname:"]
      }
    }
  ]
}
```

**Fields**:
- `name`: Skill identifier (matches skill directory name)
- `ruleType`: `"suggest"` (recommend) or `"block"` (enforce)
- `enforcementLevel`: `"critical"`, `"high"`, `"medium"`, `"low"`
- `promptTriggers`:
  - `keywords`: Literal strings to match in prompts (case-insensitive)
  - `intentPatterns`: Regex patterns for intent detection
- `fileTriggers`:
  - `pathPatterns`: File path glob patterns
  - `contentPatterns`: Regex patterns for file content
  - `exclusions`: Paths to exclude

## Configured Skills

The following skills are configured for auto-activation:

### High Priority (🟡)
- **skill-creator** - Creating and managing skills
- **mcp-builder** - Model Context Protocol server development
- **artifacts-builder** - Claude.ai React artifacts
- **webapp-testing** - Playwright E2E testing
- **brand-guidelines** - Anthropic brand styling
- **docx** - Word document manipulation
- **pdf** - PDF processing
- **pptx** - PowerPoint generation
- **xlsx** - Excel spreadsheet creation

### Medium Priority (🔵)
- **algorithmic-art** - Generative art with p5.js
- **canvas-design** - Visual design in PNG/PDF
- **slack-gif-creator** - Animated GIF creation
- **theme-factory** - Styling and themes
- **internal-comms** - Internal communications templates

## Usage Examples

### Example 1: Creating a New Skill

**User prompt**: "I want to create a new skill for API testing"

**Hook detects**:
- Keyword match: "create" + "skill"
- Intent pattern: `(create|build).*?skill`

**Claude receives**:
```
🟡 HIGH PRIORITY:
  • skill-creator
    Reason: keyword match, intent pattern
```

**Claude action**: Activates `skill-creator` skill before responding

### Example 2: Working with Excel

**User prompt**: "Help me create a spreadsheet with sales data and formulas"

**Hook detects**:
- Keywords: "spreadsheet", "formulas"
- Intent pattern: `(create|edit).*?spreadsheet`

**Claude receives**:
```
🟡 HIGH PRIORITY:
  • xlsx
    Reason: keyword match
```

### Example 3: Editing a SKILL.md File

**User edits**: `/path/to/my-skill/SKILL.md`

**post-tool-use-tracker detects**:
- File extension: `.md`
- Filename: `SKILL.md`

**Claude receives**:
```
💡 Working on a SKILL.md file? Consider using the 'skill-creator' skill for best practices.
```

## Customization

### Adding New Skills

1. Add skill configuration to `.claude/skills/skill-rules.json`:

```json
{
  "name": "my-new-skill",
  "ruleType": "suggest",
  "enforcementLevel": "high",
  "promptTriggers": {
    "keywords": ["my keyword"],
    "intentPatterns": ["pattern.*regex"]
  }
}
```

2. The hook will automatically detect and suggest your skill

### Modifying Triggers

Edit `.claude/skills/skill-rules.json` to:
- Add/remove keywords
- Update intent patterns (regex)
- Change enforcement levels
- Add file path patterns

### Disabling Auto-Activation

To disable a skill's auto-activation without removing it:
- Remove or comment out its entry in `skill-rules.json`
- OR set `enforcementLevel` to `"low"` to reduce prominence

## Requirements

### Dependencies

The TypeScript hook requires:
- **Node.js** (v16+)
- **tsx** (installed via npx automatically)

### Permissions

Hook scripts must be executable:
```bash
chmod +x .claude/hooks/*.sh
chmod +x .claude/hooks/*.ts
```

## Troubleshooting

### Hook Not Running

1. Check hook metadata files exist:
   - `.claude/hooks/skill-activation-prompt.json`
   - `.claude/hooks/post-tool-use-tracker.json`

2. Verify executable permissions:
   ```bash
   ls -la .claude/hooks/
   ```

3. Check Claude Code settings for hook enablement

### Skills Not Being Suggested

1. Verify `.claude/skills/skill-rules.json` syntax:
   ```bash
   cat .claude/skills/skill-rules.json | jq .
   ```

2. Check that keywords/patterns match your prompt:
   - Keywords are case-insensitive
   - Intent patterns use regex syntax

3. Review hook output in Claude Code logs

### TypeScript Errors

1. Ensure TypeScript file has execute permissions
2. Check npx/tsx availability:
   ```bash
   npx tsx --version
   ```

3. Review error output in `.claude/cache/` logs

## Performance

**Minimal Overhead**:
- Hook execution: ~50-200ms per prompt
- No impact on Claude's response quality
- Asynchronous file logging

**Resource Usage**:
- Skill rules file: ~5-15KB
- Log files: Rotate automatically (future enhancement)
- Memory: Negligible (single-execution hooks)

## Credits

This auto-activation infrastructure is inspired by the [claude-code-infrastructure-showcase](https://github.com/martensjacobjm/claude-code-infrastructure-showcase) repository by Jacob Martens.

## License

See main repository LICENSE file.
