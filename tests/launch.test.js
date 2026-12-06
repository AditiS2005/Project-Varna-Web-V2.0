import test from 'node:test';
import assert from 'node:assert/strict';
import {
  site,
  releaseAvailable,
  sourceAvailable,
  getFaq,
  getReleaseStatus,
} from '../src/data/site.js';
import { activateDialog } from '../src/lib/dialog.js';

test('prelaunch state exposes no release or public source action', () => {
  assert.equal(releaseAvailable(), false);
  assert.equal(sourceAvailable(), false);
  assert.match(getFaq().find(([q]) => q.includes('install'))[1], /coming soon/);
  assert.match(getFaq().find(([q]) => q.includes('source code'))[1], /unavailable/);
});

test('release requires an explicit state, HTTPS URL, version, and size', () => {
  const ready = {
    available: true,
    url: 'https://example.com/varna.apk',
    version: '1.0',
    size: '25 MB',
  };
  assert.equal(releaseAvailable(ready), true);
  for (const missing of ['url', 'version', 'size'])
    assert.equal(releaseAvailable({ ...ready, [missing]: '' }), false);
  assert.equal(releaseAvailable({ ...ready, available: false }), false);
  assert.equal(releaseAvailable({ ...ready, url: 'javascript:alert(1)' }), false);
  const faq = getFaq({
    ...site,
    release: ready,
    source: { available: true, url: 'https://example.com/source' },
  });
  assert.match(faq.find(([q]) => q.includes('install'))[1], /tap Install/);
  assert.match(faq.find(([q]) => q.includes('source code'))[1], /available through/);
});

test('public source is opt in and must use HTTPS', () => {
  assert.equal(sourceAvailable({ available: true, url: 'https://example.com/source' }), true);
  assert.equal(sourceAvailable({ available: false, url: 'https://example.com/source' }), false);
  assert.equal(sourceAvailable({ available: true, url: '' }), false);
});

test('the release label stays in development until a complete download is available', () => {
  const complete = {
    available: true,
    url: 'https://example.com/varna.apk',
    version: '1.0',
    size: '25 MB',
  };
  assert.equal(getReleaseStatus(), 'In development');
  assert.equal(getReleaseStatus({ ...complete, size: '' }), 'In development');
  assert.equal(getReleaseStatus({ ...complete, available: false }), 'In development');
  assert.equal(getReleaseStatus(complete), 'Android beta available');
});

test('closing a dialog restores the existing scroll style and trigger focus', () => {
  const body = { style: { overflow: 'auto' } };
  let focused = 0;
  const trigger = {
    isConnected: true,
    focus() {
      focused++;
    },
  };
  const dialog = {
    open: false,
    showModal() {
      this.open = true;
    },
    close() {
      this.open = false;
    },
  };
  const close = activateDialog(dialog, body, trigger);
  assert.equal(dialog.open, true);
  assert.equal(body.style.overflow, 'hidden');
  close();
  assert.equal(dialog.open, false);
  assert.equal(body.style.overflow, 'auto');
  assert.equal(focused, 1);
  // A second mount must acquire its own lock after the previous dialog is gone.
  const secondClose = activateDialog(dialog, body, trigger);
  assert.equal(body.style.overflow, 'hidden');
  secondClose();
  assert.equal(body.style.overflow, 'auto');
});

test('an unsuccessful native dialog open releases its scroll lock', () => {
  const body = { style: { overflow: '' } };
  assert.throws(() =>
    activateDialog(
      {
        open: false,
        showModal() {
          throw new Error('Unavailable');
        },
      },
      body,
    ),
  );
  assert.equal(body.style.overflow, '');
});

test('dialog cleanup tolerates a detached trigger', () => {
  const body = { style: { overflow: '' } };
  const dialog = {
    open: true,
    close() {
      this.open = false;
    },
  };
  const close = activateDialog(dialog, body, {
    isConnected: false,
    focus() {
      throw new Error('Detached');
    },
  });
  assert.doesNotThrow(close);
  assert.equal(body.style.overflow, '');
});

// Shared roving focus must behave the same in both tab-based sections.
const { getNextTabIndex } = await import('../src/lib/tabNavigation.js');
const { getLocalAnchor } = await import('../src/lib/anchorNavigation.js');

test('tabs wrap, support boundary keys, and leave ordinary keys alone', () => {
  assert.equal(getNextTabIndex('ArrowRight', 4, 5), 0);
  assert.equal(getNextTabIndex('ArrowLeft', 0, 5), 4);
  assert.equal(getNextTabIndex('ArrowDown', 4, 5), 0);
  assert.equal(getNextTabIndex('ArrowUp', 0, 5), 4);
  assert.equal(getNextTabIndex('Home', 3, 5), 0);
  assert.equal(getNextTabIndex('End', 0, 5), 4);
  assert.equal(getNextTabIndex('Tab', 1, 5), null);
  assert.equal(getNextTabIndex('ArrowRight', 0, 0), null);
});

test('smooth navigation accepts same-page hashes and preserves external navigation', () => {
  const current = 'https://varna.example/';
  assert.deepEqual(getLocalAnchor('/#specs', current), { hash: '#specs', id: 'specs' });
  assert.equal(getLocalAnchor('https://other.example/#specs', current), null);
  assert.equal(getLocalAnchor('/another-page#specs', current), null);
  assert.equal(getLocalAnchor('/?other=1#specs', current), null);
  assert.equal(getLocalAnchor('#%E0%A4%A', current), null);
  assert.equal(getLocalAnchor('/', current), null);
});
