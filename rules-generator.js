/**
 * 2026 Stack-Aware AGENTS.md / CLAUDE.md / .cursorrules Generator Engine
 * Pure ES module with zero dependencies — shared by index.html & node --test.
 */

export const STACKS = [
  {
    id: 'nextjs',
    label: 'Next.js / React (TypeScript)',
    testCmd: 'npm test',
    lintCmd: 'npm run lint && npx tsc --noEmit',
    structure: 'App Router under `src/app/`, shared UI in `src/components/`, pure business logic in `src/lib/`.'
  },
  {
    id: 'mv3',
    label: 'Chrome Extension (Manifest V3)',
    testCmd: 'node --test',
    lintCmd: 'node preflight-check.mjs manifest.json',
    structure: 'Manifest V3 only (`activeTab` + `storage` minimal permissions, zero remote JS, zero inline script handlers).'
  },
  {
    id: 'node',
    label: 'Node.js / Express / API',
    testCmd: 'node --test',
    lintCmd: 'npm run lint',
    structure: 'Keep HTTP handlers thin in `src/routes/`, isolate pure domain logic in `src/services/`, validate all request payloads.'
  },
  {
    id: 'python',
    label: 'Python / FastAPI / Data',
    testCmd: 'pytest -q',
    lintCmd: 'ruff check .',
    structure: 'Use type hints everywhere, keep FastAPI routers thin, isolate pure computations and Pydantic schemas.'
  },
  {
    id: 'vanilla',
    label: 'Zero-Backend Local-First Web App',
    testCmd: 'node --test',
    lintCmd: 'node --test *.test.mjs',
    structure: 'Zero runtime npm deps; keep pure ES module math in `engine.js` shared by `index.html` and `engine.test.mjs`.'
  }
];

export function generateRulesBundle({
  projectName = 'my-project',
  stackId = 'nextjs',
  customTestCmd = '',
  minimalDiffs = true,
  requireTests = true,
  noNewDeps = true,
  strictSecurity = true,
  planFirst = true
} = {}) {
  const stack = STACKS.find((s) => s.id === stackId) || STACKS[0];
  const name = String(projectName || '').trim() || 'my-project';
  const testCmd = String(customTestCmd || '').trim() || stack.testCmd;

  const rules = [];
  if (minimalDiffs) rules.push('Make the smallest surgical diff possible; never refactor unrelated files or formatting.');
  if (requireTests) rules.push(`Write or update unit/regression tests before finalizing, and run \`${testCmd}\` to verify 100% pass.`);
  if (noNewDeps) rules.push('Do NOT add new runtime packages or external CDN scripts unless explicitly approved.');
  if (strictSecurity) rules.push('Never hardcode secrets, API keys, Bearer tokens, or customer PII; keep sensitive data local.');
  if (planFirst) rules.push('For non-trivial bugs or multi-file changes, state root cause and list target files before editing.');

  const agentsMd = [
    `# AGENTS.md — ${name}`,
    '',
    '## Stack & Architecture',
    `- **Stack**: ${stack.label}`,
    `- **Layout**: ${stack.structure}`,
    `- **Test Command**: \`${testCmd}\``,
    `- **Check / Lint Command**: \`${stack.lintCmd}\``,
    '',
    '## Hard Guardrails',
    ...rules.map((r) => `- ${r}`),
    '',
    '## Definition of Done',
    `1. \`${testCmd}\` exits with code 0 (zero skipped or flaky tests).`,
    `2. \`${stack.lintCmd}\` passes with zero errors.`,
    '3. Diff stays tightly scoped to the user request and includes a concise summary of exact files changed.'
  ].join('\n');

  const claudeMd = [
    `# CLAUDE.md — Claude Code Instructions (${name})`,
    '',
    '## Core Workflow',
    `- Target stack: **${stack.label}**.`,
    `- Architecture: ${stack.structure}`,
    ...rules.map((r) => `- ${r}`),
    '',
    '## Commands',
    '```bash',
    `# Run tests`,
    testCmd,
    `# Run checks`,
    stack.lintCmd,
    '```',
    '',
    '## Bug-Fixing Protocol',
    '1. Reproduce or identify the single root cause first.',
    '2. Add a minimal failing regression test whenever possible.',
    '3. Apply the minimal fix and re-run the test suite before reporting done.'
  ].join('\n');

  const cursorRules = [
    `# .cursorrules — ${name} (${stack.label})`,
    '',
    'You are working inside a strict production codebase. Follow these rules on every edit:',
    '',
    `Architecture: ${stack.structure}`,
    `Test command: ${testCmd}`,
    `Check command: ${stack.lintCmd}`,
    '',
    'Rules:',
    ...rules.map((r, i) => `${i + 1}. ${r}`)
  ].join('\n');

  return {
    stack,
    agentsMd,
    claudeMd,
    cursorRules,
    lineCounts: {
      agentsMd: agentsMd.split('\n').length,
      claudeMd: claudeMd.split('\n').length,
      cursorRules: cursorRules.split('\n').length
    }
  };
}
