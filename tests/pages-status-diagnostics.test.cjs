'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const source = fs.readFileSync(path.join(__dirname, '../assets/site.js'), 'utf8');
const start = source.indexOf('function systemObservationHint(');
const end = source.indexOf('async function loadSystemStatus()', start);
assert.ok(start >= 0 && end > start);
const sandbox = {};
vm.runInNewContext(source.slice(start, end) + '\nthis.hint = systemObservationHint; this.readyHint = systemReadinessHint;', sandbox);

test('diagnostics never reveal private error messages or codes', () => {
  const result = sandbox.hint({status: 'rejected', reason: {
    status: 503, code: 'PRIVATE_CODE', message: 'private-secret',
  }});
  assert.match(result, /HTTP 503/);
  assert.doesNotMatch(result, /private-secret|PRIVATE_CODE/);
  assert.doesNotMatch(sandbox.hint({status: 'rejected', reason: {message: 'private-secret'}}), /private-secret/);
});

test('authentication failure has safe recovery advice', () => {
  assert.match(sandbox.hint({status: 'rejected', reason: {code: 'AUTH_REQUIRED'}}), /iniciar sesión/);
});

test('release certification failure remains specific when apiRequest assigns a fallback code', async () => {
  const requestStart = source.indexOf('async function parseResponse(');
  const requestEnd = source.indexOf('function showAccess(', requestStart);
  const documentStart = source.indexOf('function conversationDocumentsFailure(');
  const documentEnd = source.indexOf('async function loadConversationDocuments(', documentStart);
  assert.ok(requestStart >= 0 && requestEnd > requestStart);
  assert.ok(documentStart >= 0 && documentEnd > documentStart);
  const context = {
    state: {authEpoch: 0, vaultReadGeneration: 0, vaultUnlocked: true},
    fetch: async () => ({
      status: 503,
      ok: false,
      text: async () => JSON.stringify({error: 'production_release_not_certified'}),
      headers: {get: () => ''},
    }),
    clearVaultSensitiveView: () => {},
  };
  vm.runInNewContext(source.slice(requestStart, requestEnd)
    + source.slice(documentStart, documentEnd)
    + '\nthis.request = apiRequest; this.failure = conversationDocumentsFailure;', context);
  await assert.rejects(context.request('/api/attachments'), error => {
    assert.equal(error.code, 'REQUEST_FAILED');
    assert.equal(error.message, 'production_release_not_certified');
    assert.match(context.failure(error), /release activo no está certificado/);
    return true;
  });
});

test('readiness reports only explicitly failed known dependencies', () => {
  const result = sandbox.readyHint({status: 'fulfilled', value: {
    status: 503, body: {ready: false, upstream_ready: false, inventory_complete: true,
      workspace_closure_complete: false, secret: 'private-secret'},
  }});
  assert.match(result, /API cognitiva/);
  assert.match(result, /espacio de trabajo/);
  assert.doesNotMatch(result, /inventario|private-secret/);
  assert.equal(sandbox.readyHint({status: 'fulfilled', value: {status: 200, body: {ready: true}}}), '');
});

test('tidex remains owner-gated and release blockers are distinguished', () => {
  assert.match(source, /state\.vaultUnlocked \? apiRequest\('\/api\/tidex\/consultability'\)/);
  assert.match(source, /const tidexReachable = valueOrUnknown\(tidex, tidexStatusReachable\)/);
  assert.match(source, /Bloqueado: release no certificada/);
  assert.match(source, /note\.textContent = hint/);
});

test('system panel renders sanitized diagnostics without changing verification status', async () => {
  const endOfStatus = source.indexOf('function clearVaultSensitiveView', end);
  assert.ok(endOfStatus > end);
  const nodes = new Map();
  const element = () => ({
    textContent: '', children: [], append(...children) { this.children.push(...children); },
    replaceChildren(...children) { this.children = children; },
  });
  const get = id => {
    if (!nodes.has(id)) nodes.set(id, element());
    return nodes.get(id);
  };
  const responses = [
    {status: 200, body: {status: 'alive'}},
    {status: 503, body: {ready: false, upstream_ready: false}},
    {}, {}, {failure: {status: 503, message: 'production_release_not_certified'}},
    {schema: 'invalid', secret: 'private-secret'}, {}, {},
  ];
  const next = () => {
    const response = responses.shift();
    return response.failure ? Promise.reject(response.failure) : Promise.resolve(response);
  };
  const context = {
    state: {systemRequestId: 0, sessionId: 's', conversationId: 'c', vaultUnlocked: false},
    $: get, document: {createElement: element},
    readRuntimeObservation: next, apiRequest: next,
    runtimeCard: () => element(), scheduleSystemStatusRefresh: () => {}, showAccess: () => {},
  };
  vm.runInNewContext(source.slice(source.indexOf('function tidexStatusReachable('), endOfStatus)
    + '\nthis.load = loadSystemStatus;', context);
  await context.load();
  const rows = get('system-integration-checks').children;
  assert.equal(rows.length, 8);
  assert.match(rows[0].children[0].children[1].textContent, /API cognitiva/);
  assert.match(rows[2].children[0].children[1].textContent, /HTTP 503/);
  assert.equal(rows[2].children[1].textContent, 'Bloqueado: release no certificada');
  assert.equal(rows[5].children[1].textContent, 'Pendiente');
  assert.match(rows[6].children[0].children[1].textContent, /Desbloquea/);
  assert.doesNotMatch(JSON.stringify(rows), /private-secret|production_release_not_certified/);
  assert.match(get('system-cutover-verdict').textContent, /0 de 8 conexiones comprobadas/);
});
