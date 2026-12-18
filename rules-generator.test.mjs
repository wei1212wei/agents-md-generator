import test from 'node:test';
import assert from 'node:assert/strict';
import { STACKS, generateRulesBundle } from './rules-generator.js';

test('generateRulesBundle creates concise AGENTS.md, CLAUDE.md, and .cursorrules for every stack', () => {
  assert.equal(STACKS.length, 5);
  for (const st of STACKS) {
    const out = generateRulesBundle({ projectName: 'demo-app', stackId: st.id });
    assert.ok(out.agentsMd.includes('# AGENTS.md — demo-app'));
    assert.ok(out.claudeMd.includes('# CLAUDE.md'));
    assert.ok(out.cursorRules.includes('# .cursorrules'));
    assert.ok(out.agentsMd.includes(st.testCmd));
    assert.ok(out.lineCounts.agentsMd <= 35, 'Keep AGENTS.md concise to preserve context window');
  }
});

test('customTestCmd and guardrail toggles are respected cleanly', () => {
  const out = generateRulesBundle({
    projectName: 'fast-api-svc',
    stackId: 'python',
    customTestCmd: 'pytest tests/unit -q',
    noNewDeps: false,
    requireTests: true
  });
  assert.ok(out.agentsMd.includes('pytest tests/unit -q'));
  assert.ok(!out.agentsMd.includes('Do NOT add new runtime packages'));
});
