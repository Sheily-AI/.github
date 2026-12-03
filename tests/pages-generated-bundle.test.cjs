'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');

test('published bundle identifies its canonical source and contains no static runtime snapshot', () => {
  const html = fs.readFileSync('index.html', 'utf8');
  const site = fs.readFileSync('assets/site.js', 'utf8');
  const provenance = JSON.parse(fs.readFileSync('assets/build-provenance.json', 'utf8'));
  assert.equal(provenance.schema, 'sheily.pages.build-provenance/v1');
  assert.equal(provenance.source_repository, 'Sheily-AI/SHEILY-COGNITIVA');
  assert.match(provenance.source_sha, /^[0-9a-f]{40}$/);
  assert.match(html, /id="connectome-mode-live"[^>]+checked/);
  assert.match(site, /Sin ejecución verificada en curso/);
  assert.doesNotMatch(html, /neural-status|static-snapshot/);
  assert.equal(fs.existsSync('assets/neural-status.json'), false);
  assert.equal(fs.existsSync('assets/neural-status.js'), false);
});

test('published files match the bundle provenance digests', () => {
  const provenance = JSON.parse(fs.readFileSync('assets/build-provenance.json', 'utf8'));
  assert.ok(Object.keys(provenance.files).length > 0);
  for (const [file, expected] of Object.entries(provenance.files)) {
    assert.ok(file === 'index.html' || file.startsWith('assets/'));
    assert.ok(!file.split('/').includes('..'));
    assert.match(expected, /^[0-9a-f]{64}$/);
    const contents = fs.readFileSync(path.join('.', file), 'utf8').replace(/\r\n/g, '\n');
    const actual = crypto.createHash('sha256').update(contents).digest('hex');
    assert.equal(actual, expected, `bundle digest mismatch: ${file}`);
  }
});
