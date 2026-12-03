'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const source = fs.readFileSync(path.join(__dirname, '../assets/site.js'), 'utf8');
const gateStart = source.indexOf('function lifelongMemoryTrainingAllowed(');
const gateEnd = source.indexOf('function lifelongMemoryIntegrity(', gateStart);
const controlsStart = source.indexOf('function updateLifelongMemoryTrainingControls(', gateEnd);
const controlsEnd = source.indexOf('function renderLifelongMemoryStatus(', controlsStart);
assert.ok(gateStart >= 0 && gateEnd > gateStart);
assert.ok(controlsStart >= 0 && controlsEnd > controlsStart);

function createHarness({ allowed, busy = false }) {
  const elements = {
    'lifelong-memory-training-fields': {disabled: true},
    'lifelong-memory-train-submit': {disabled: false},
    'lifelong-memory-selected-count': {textContent: ''},
    'lifelong-memory-training-policy': {textContent: ''},
    'lifelong-memory-max-steps': {value: '', max: '', removeAttribute(name) { if (name === 'max') this.max = ''; }},
    'lifelong-memory-sources': {querySelectorAll: () => []},
    'lifelong-memory-canonical-mode': {disabled: false},
    'lifelong-memory-canonical-sources': {querySelectorAll: () => []},
  };
  const state = {
    lifelongMemoryTrainingBusy: busy,
    lifelongMemoryStatus: {
      enabled: true,
      available: true,
      source_authority: 'sheily',
      training: {enabled: true, default_max_steps: 8},
    },
    controlAccess: {learning: {allowed, reason: allowed ? '' : 'private_session_locked'}},
    lifelongMemorySourceMode: 'archive',
    lifelongMemorySelectedSources: [],
    lifelongMemoryCanonicalSelected: [],
    lifelongMemorySources: [],
  };
  const sandbox = {
    state,
    $: id => elements[id],
    canonicalTrainingAvailable: () => false,
    lifelongMemorySelectableSource: () => false,
    lifelongMemorySourceId: () => '',
    accessReason: code => code === 'private_session_locked' ? 'Desbloquea la zona privada.' : 'Permiso no confirmado.',
  };
  vm.runInNewContext(source.slice(gateStart, gateEnd) + source.slice(controlsStart, controlsEnd)
    + '\nthis.update = updateLifelongMemoryTrainingControls;', sandbox);
  return {elements, sandbox};
}

test('learning form permits local drafts while authorization keeps candidate creation blocked', () => {
  const {elements, sandbox} = createHarness({allowed: false});
  sandbox.update();
  assert.equal(elements['lifelong-memory-training-fields'].disabled, false);
  assert.equal(elements['lifelong-memory-train-submit'].disabled, true);
  assert.match(elements['lifelong-memory-training-policy'].textContent, /preparar el borrador sin enviarlo/);
  assert.match(elements['lifelong-memory-training-policy'].textContent, /Desbloquea la zona privada/);
});

test('learning form stays editable after authorization and locks only while submitting', () => {
  const authorized = createHarness({allowed: true});
  authorized.sandbox.update();
  assert.equal(authorized.elements['lifelong-memory-training-fields'].disabled, false);
  assert.equal(authorized.elements['lifelong-memory-train-submit'].disabled, false);

  const submitting = createHarness({allowed: true, busy: true});
  submitting.sandbox.update();
  assert.equal(submitting.elements['lifelong-memory-training-fields'].disabled, true);
  assert.equal(submitting.elements['lifelong-memory-train-submit'].disabled, true);
});

test('learning form fieldset is not disabled in static markup and submission rechecks authorization', () => {
  const html = fs.readFileSync(path.join(__dirname, '../index.html'), 'utf8');
  assert.match(html, /<fieldset id="lifelong-memory-training-fields">/);
  assert.doesNotMatch(html, /<fieldset id="lifelong-memory-training-fields" disabled/);
  assert.match(source, /function lifelongMemoryTrainingPayload\(\) \{\s*if \(!lifelongMemoryTrainingAllowed\(\) \|\| state\.lifelongMemoryTrainingBusy\) throw/);
});
