'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

const source = fs.readFileSync('assets/site.js', 'utf8');
const start = source.indexOf('function connectomeTurnTiming(');
const end = source.indexOf('\nfunction renderObservedConnectome(', start);
assert.ok(start >= 0 && end > start, 'connectome timing helpers must exist');
const context = {};
vm.runInNewContext(source.slice(start, end), context);
const now = Date.parse('2026-11-18T20:00:00Z');

function snapshot(status, startTime, endTime, verified = true, available = true) {
  return {
    latest_turn: { terminal_status: status, started_at: startTime, ended_at: endTime, available },
    evidence: { journal_integrity_verified: verified },
  };
}

test('only a recent, verified, unfinished turn is presented as running', () => {
  const recent = '2026-11-18T19:59:50Z';
  assert.equal(context.connectomeTurnTiming(snapshot('RUNNING', recent), now).running, true);
  assert.equal(context.connectomeTurnTiming(snapshot('COMMITTED', recent, '2026-11-18T19:59:58Z'), now).running, false);
  assert.equal(context.connectomeTurnTiming(snapshot('RUNNING', recent, '2026-11-18T19:59:58Z'), now).running, false);
  assert.equal(context.connectomeTurnTiming(snapshot('RUNNING', '2026-11-18T19:00:00Z'), now).running, false);
  assert.equal(context.connectomeTurnTiming(snapshot('RUNNING', undefined), now).running, false);
  assert.equal(context.connectomeTurnTiming(snapshot('RUNNING', recent, undefined, false), now).running, false);
  assert.equal(context.connectomeTurnTiming(snapshot('RUNNING', recent, undefined, true, false), now).running, false);
  assert.equal(context.connectomeTurnTiming(snapshot('RUNNING', '2026-11-18T20:00:06Z'), now).running, false);
});
