// Recursive JSON structure diff

function diffJsonValues(a, b, path) {
  const results = [];

  if (typeof a !== typeof b || (Array.isArray(a) !== Array.isArray(b))) {
    results.push({ type: 'changed', path, from: a, to: b });
    return results;
  }

  if (Array.isArray(a)) {
    const len = Math.max(a.length, b.length);
    for (let i = 0; i < len; i++) {
      const p = path ? `${path}[${i}]` : `[${i}]`;
      if (i >= a.length) {
        results.push({ type: 'added', path: p, value: b[i] });
      } else if (i >= b.length) {
        results.push({ type: 'removed', path: p, value: a[i] });
      } else {
        results.push(...diffJsonValues(a[i], b[i], p));
      }
    }
    return results;
  }

  if (a !== null && typeof a === 'object') {
    const keys = new Set([...Object.keys(a), ...Object.keys(b)]);
    for (const key of keys) {
      const p = path ? `${path}.${key}` : key;
      if (!(key in a)) {
        results.push({ type: 'added', path: p, value: b[key] });
      } else if (!(key in b)) {
        results.push({ type: 'removed', path: p, value: a[key] });
      } else {
        results.push(...diffJsonValues(a[key], b[key], p));
      }
    }
    return results;
  }

  if (a !== b) {
    results.push({ type: 'changed', path, from: a, to: b });
  }
  return results;
}

function renderJsonDiff(origStr, modStr) {
  if (!origStr && !modStr) {
    return '<div class="result-empty">Nothing to compare</div>';
  }

  let origJson, modJson;
  try {
    origJson = JSON.parse(origStr || '{}');
  } catch (e) {
    return `<div class="result-empty" style="color:#991b1b">Original JSON error: ${escJsonHtml(e.message)}</div>`;
  }
  try {
    modJson = JSON.parse(modStr || '{}');
  } catch (e) {
    return `<div class="result-empty" style="color:#991b1b">Modified JSON error: ${escJsonHtml(e.message)}</div>`;
  }

  const diffs = diffJsonValues(origJson, modJson, '');

  if (diffs.length === 0) {
    return '<div class="result-empty" style="color:#166534">✓ No differences found</div>';
  }

  let added = 0, removed = 0, changed = 0;
  const rows = diffs.map(d => {
    if (d.type === 'added')   { added++;   return jdiffRow('added', d.path, null, d.value); }
    if (d.type === 'removed') { removed++; return jdiffRow('removed', d.path, d.value, null); }
    if (d.type === 'changed') { changed++; return jdiffRow('changed', d.path, d.from, d.to); }
    return '';
  });

  const stats = `<div class="diff-stats">
    <span class="stat-add">+${added} added</span>
    <span class="stat-del">-${removed} removed</span>
    <span class="stat-eq">${changed} changed</span>
  </div>`;

  return stats + rows.join('');
}

function jdiffRow(type, path, from, to) {
  let content = '';
  if (type === 'added') {
    content = `<span class="jdiff-path">${escJsonHtml(path)}</span>` +
      `<span style="color:#166534">+ ${escJsonHtml(JSON.stringify(to))}</span>`;
  } else if (type === 'removed') {
    content = `<span class="jdiff-path">${escJsonHtml(path)}</span>` +
      `<span style="color:#991b1b">- ${escJsonHtml(JSON.stringify(from))}</span>`;
  } else {
    content = `<span class="jdiff-path">${escJsonHtml(path)}</span>` +
      `<span style="color:#991b1b">${escJsonHtml(JSON.stringify(from))}</span>` +
      `<span class="jdiff-arrow">→</span>` +
      `<span style="color:#166534">${escJsonHtml(JSON.stringify(to))}</span>`;
  }
  return `<div class="jdiff-item ${type}">${content}</div>`;
}

function escJsonHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}
