// Tab switching
document.querySelectorAll('.tab').forEach(tab => {
  tab.addEventListener('click', () => {
    const target = tab.dataset.tab;
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.panel').forEach(p => p.classList.remove('active'));
    tab.classList.add('active');
    document.getElementById('panel-' + target).classList.add('active');
  });
});

// ── Text Diff ──────────────────────────────────────────────

let diffMode = 'lines';

document.querySelectorAll('.mode-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.mode-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    diffMode = btn.dataset.mode;
  });
});

document.getElementById('btn-compare').addEventListener('click', () => {
  const original = document.getElementById('diff-original').value;
  const modified = document.getElementById('diff-modified').value;
  const result = document.getElementById('diff-result');
  result.innerHTML = renderTextDiff(original, modified, diffMode);
});

document.getElementById('btn-swap').addEventListener('click', () => {
  const orig = document.getElementById('diff-original');
  const mod = document.getElementById('diff-modified');
  [orig.value, mod.value] = [mod.value, orig.value];
});

document.getElementById('btn-clear-diff').addEventListener('click', () => {
  document.getElementById('diff-original').value = '';
  document.getElementById('diff-modified').value = '';
  document.getElementById('diff-result').innerHTML = '';
});

// ── JSON Diff ──────────────────────────────────────────────

document.getElementById('btn-json-compare').addEventListener('click', () => {
  const origVal = document.getElementById('jdiff-original').value.trim();
  const modVal = document.getElementById('jdiff-modified').value.trim();
  const result = document.getElementById('jdiff-result');
  result.innerHTML = renderJsonDiff(origVal, modVal);
});

document.getElementById('btn-clear-jdiff').addEventListener('click', () => {
  document.getElementById('jdiff-original').value = '';
  document.getElementById('jdiff-modified').value = '';
  document.getElementById('jdiff-result').innerHTML = '';
});

// ── JSON Formatter ─────────────────────────────────────────

document.getElementById('btn-format').addEventListener('click', () => {
  const input = document.getElementById('json-input');
  const status = document.getElementById('json-status');
  const res = jsonFormat(input.value);
  if (res.error) {
    setStatus(status, 'error', '✗ ' + res.error);
  } else {
    input.value = res.output;
    setStatus(status, 'success', '✓ Formatted');
  }
});

document.getElementById('btn-minify').addEventListener('click', () => {
  const input = document.getElementById('json-input');
  const status = document.getElementById('json-status');
  const res = jsonMinify(input.value);
  if (res.error) {
    setStatus(status, 'error', '✗ ' + res.error);
  } else {
    input.value = res.output;
    setStatus(status, 'info', '✓ Minified');
  }
});

document.getElementById('btn-copy-json').addEventListener('click', () => {
  const val = document.getElementById('json-input').value;
  copyToClipboard(val, document.getElementById('json-status'), 'Copied!');
});

document.getElementById('btn-clear-json').addEventListener('click', () => {
  document.getElementById('json-input').value = '';
  document.getElementById('json-status').className = 'status-bar';
  document.getElementById('json-status').textContent = '';
});

// ── Base64 ─────────────────────────────────────────────────

document.getElementById('btn-encode').addEventListener('click', () => {
  const input = document.getElementById('b64-input').value;
  const status = document.getElementById('b64-status');
  const res = base64Encode(input);
  if (res.error) {
    setStatus(status, 'error', '✗ ' + res.error);
  } else {
    document.getElementById('b64-output').value = res.output;
    setStatus(status, 'success', '✓ Encoded');
  }
});

document.getElementById('btn-decode').addEventListener('click', () => {
  const input = document.getElementById('b64-input').value;
  const status = document.getElementById('b64-status');
  const res = base64Decode(input);
  if (res.error) {
    setStatus(status, 'error', '✗ ' + res.error);
  } else {
    document.getElementById('b64-output').value = res.output;
    setStatus(status, 'success', '✓ Decoded');
  }
});

document.getElementById('btn-copy-b64').addEventListener('click', () => {
  const val = document.getElementById('b64-output').value;
  copyToClipboard(val, document.getElementById('b64-status'), 'Copied!');
});

document.getElementById('btn-clear-b64').addEventListener('click', () => {
  document.getElementById('b64-input').value = '';
  document.getElementById('b64-output').value = '';
  document.getElementById('b64-status').className = 'status-bar';
  document.getElementById('b64-status').textContent = '';
});

// ── Word Counter ───────────────────────────────────────────

document.getElementById('counter-input').addEventListener('input', (e) => {
  const stats = countText(e.target.value);
  document.getElementById('stat-words').textContent = stats.words;
  document.getElementById('stat-chars').textContent = stats.chars;
  document.getElementById('stat-chars-no-space').textContent = stats.charsNoSpace;
  document.getElementById('stat-lines').textContent = stats.lines;
  document.getElementById('stat-sentences').textContent = stats.sentences;
  document.getElementById('stat-paragraphs').textContent = stats.paragraphs;
});

// ── Helpers ────────────────────────────────────────────────

function setStatus(el, type, msg) {
  el.className = 'status-bar ' + type;
  el.textContent = msg;
}

function copyToClipboard(text, statusEl, msg) {
  if (!text) return;
  navigator.clipboard.writeText(text).then(() => {
    if (statusEl) setStatus(statusEl, 'info', '✓ ' + msg);
  });
}
