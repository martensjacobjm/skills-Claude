#!/usr/bin/env node

import * as fs from 'fs';
import * as path from 'path';

interface HookInput {
  sessionId: string;
  transcriptPath: string;
  prompt: string;
}

interface PromptTriggers {
  keywords?: string[];
  intentPatterns?: string[];
}

interface FileTriggers {
  pathPatterns?: string[];
  contentPatterns?: string[];
  exclusions?: string[];
}

interface SkillRule {
  name: string;
  ruleType: 'suggest' | 'block';
  enforcementLevel: 'critical' | 'high' | 'medium' | 'low';
  promptTriggers?: PromptTriggers;
  fileTriggers?: FileTriggers;
  blockMessage?: string;
}

interface SkillRulesConfig {
  skills: SkillRule[];
}

interface MatchedSkill {
  name: string;
  priority: string;
  ruleType: string;
  matchReasons: string[];
}

// Read input from stdin
function readStdin(): Promise<string> {
  return new Promise((resolve) => {
    let data = '';
    process.stdin.on('data', (chunk) => {
      data += chunk;
    });
    process.stdin.on('end', () => {
      resolve(data);
    });
  });
}

// Load skill rules from configuration file
function loadSkillRules(): SkillRulesConfig {
  const projectRoot = process.cwd();
  const rulesPath = path.join(projectRoot, '.claude', 'skills', 'skill-rules.json');

  if (!fs.existsSync(rulesPath)) {
    console.error(`Skill rules file not found at: ${rulesPath}`);
    process.exit(1);
  }

  const content = fs.readFileSync(rulesPath, 'utf-8');
  return JSON.parse(content);
}

// Check if prompt matches keywords
function matchesKeywords(prompt: string, keywords: string[]): boolean {
  const lowerPrompt = prompt.toLowerCase();
  return keywords.some(keyword => lowerPrompt.includes(keyword.toLowerCase()));
}

// Check if prompt matches intent patterns
function matchesIntentPatterns(prompt: string, patterns: string[]): string[] {
  const matches: string[] = [];
  for (const pattern of patterns) {
    try {
      const regex = new RegExp(pattern, 'i');
      if (regex.test(prompt)) {
        matches.push(pattern);
      }
    } catch (e) {
      console.error(`Invalid regex pattern: ${pattern}`);
    }
  }
  return matches;
}

// Check if any files in context match file triggers
function checkFileTriggers(fileTriggers: FileTriggers | undefined): boolean {
  if (!fileTriggers) return false;

  // For now, we're focusing on prompt-based triggers
  // File context detection could be enhanced by reading from session transcript
  return false;
}

// Match skills based on prompt
function matchSkills(prompt: string, rules: SkillRulesConfig): MatchedSkill[] {
  const matched: MatchedSkill[] = [];

  for (const rule of rules.skills) {
    const matchReasons: string[] = [];

    // Check prompt triggers
    if (rule.promptTriggers) {
      if (rule.promptTriggers.keywords) {
        if (matchesKeywords(prompt, rule.promptTriggers.keywords)) {
          matchReasons.push('keyword match');
        }
      }

      if (rule.promptTriggers.intentPatterns) {
        const patternMatches = matchesIntentPatterns(prompt, rule.promptTriggers.intentPatterns);
        if (patternMatches.length > 0) {
          matchReasons.push(`intent pattern: ${patternMatches[0]}`);
        }
      }
    }

    // Check file triggers (basic implementation)
    if (rule.fileTriggers && checkFileTriggers(rule.fileTriggers)) {
      matchReasons.push('file context match');
    }

    if (matchReasons.length > 0) {
      matched.push({
        name: rule.name,
        priority: rule.enforcementLevel,
        ruleType: rule.ruleType,
        matchReasons
      });
    }
  }

  return matched;
}

// Group matched skills by priority
function groupByPriority(skills: MatchedSkill[]): Map<string, MatchedSkill[]> {
  const groups = new Map<string, MatchedSkill[]>();
  const priorities = ['critical', 'high', 'medium', 'low'];

  for (const priority of priorities) {
    groups.set(priority, []);
  }

  for (const skill of skills) {
    const group = groups.get(skill.priority);
    if (group) {
      group.push(skill);
    }
  }

  return groups;
}

// Format output for Claude
function formatOutput(matched: MatchedSkill[]): string {
  if (matched.length === 0) {
    return '';
  }

  const groups = groupByPriority(matched);
  let output = '\n';
  output += '═══════════════════════════════════════════════════════════════\n';
  output += '🎯 RELEVANT SKILLS DETECTED\n';
  output += '═══════════════════════════════════════════════════════════════\n\n';

  let hasSkills = false;

  for (const [priority, skills] of groups) {
    if (skills.length > 0) {
      hasSkills = true;
      const emoji = priority === 'critical' ? '🔴' : priority === 'high' ? '🟡' : priority === 'medium' ? '🔵' : '⚪';
      output += `${emoji} ${priority.toUpperCase()} PRIORITY:\n`;

      for (const skill of skills) {
        output += `  • ${skill.name}\n`;
        output += `    Reason: ${skill.matchReasons.join(', ')}\n`;
      }
      output += '\n';
    }
  }

  if (hasSkills) {
    output += '───────────────────────────────────────────────────────────────\n';
    output += '💡 TIP: Use the Skill tool to activate these skills BEFORE responding\n';
    output += '       Example: Skill tool with command: "skill-creator"\n';
    output += '═══════════════════════════════════════════════════════════════\n';
  }

  return output;
}

// Main execution
async function main() {
  try {
    const input = await readStdin();
    const hookInput: HookInput = JSON.parse(input);

    const rules = loadSkillRules();
    const matched = matchSkills(hookInput.prompt, rules);

    if (matched.length > 0) {
      const output = formatOutput(matched);
      console.log(output);
    }

    process.exit(0);
  } catch (error) {
    console.error('Error in skill-activation-prompt hook:', error);
    process.exit(1);
  }
}

main();
