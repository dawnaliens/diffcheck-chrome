// LCS-based diff engine — supports line, word, and char modes

function computeLCS(a, b) {
  const m = a.length, n = b.length;
  // Guard against very large inputs
  if (m * n > 4000000) return null;

  const dp = [];
  for (let i = 0; i <= m; i++) {
    dp[i] = new Int32Array(n + 1);
  }
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      dp[i][j] = a[i - 1] === b[j - 1]
        ? dp[i - 1][j - 1] + 1
        : Math.max(dp[i - 1][j], dp[i][j - 1]);
    }
  }

  // Backtrack
  const result = [];
  let i = m, j = n;
  while (i > 0 || j > 0) {
    if (i > 0 && j > 0 && a[i - 1] === b[j - 1]) {
      result.unshift({ type: 'equal', value: a[i - 1] });
      i--; j--;
    } else if (j > 0 && (i === 0 || dp[i][j - 1] >= dp[i - 1][j])) {
      result.unshift({ type: 'insert', value: b[j - 1] });
      j--;
    } else {
      result.unshift({ type: 'delete', value: a[i - 1] });
      i--;
    }
  }
  return result;
}

function tokenizeWords(text) {
  return text.match(/\S+|\s+/g) || [];
}

// Returns diff tokens for the given mode
function computeDiff(original, modified, mode) {
  let a, b;
  if (mode === 'words') {
    a = tokenizeWords(original);
    b = tokenizeWords(modified);
  } else if (mode === 'chars') {
    a = [...original];
    b = [...modified];
  } else {
    a = original.split('\n');
    b = modified.split('\n');
  }
  return computeLCS(a, b);
}

// ── Renderers ──────────────────────────────────────────────

function renderTextDiff(original, modified, mode) {
  if (!original && !modified) {
    return '<div class="result-empty">Nothing to compare</div>';
  }

  const diff = computeDiff(original, modified, mode);
  if (!diff) {
    return '<div class="result-empty" style="color:#991b1b">Text too large to diff (reduce to ~2000 lines)</div>';
  }

  if (mode === 'lines') {
    return renderLineDiff(diff);
  } else {
    return renderInlineDiff(diff, mode);
  }
}

function renderLineDiff(diff) {
  let added = 0, deleted = 0, equal = 0;
  let origLine = 1, modLine = 1;
  const rows = [];

  diff.forEach(token => {
    if (token.type === 'equal') {
      rows.push(lineRow('equal', origLine, modLine, ' ', escHtml(token.value)));
      origLine++; modLine++; equal++;
    } else if (token.type === 'delete') {
      rows.push(lineRow('deleted', origLine, '', '-', escHtml(token.value)));
      origLine++; deleted++;
    } else {
      rows.push(lineRow('inserted', '', modLine, '+', escHtml(token.value)));
      modLine++; added++;
    }
  });

  const stats = `
    <div class="diff-stats">
      <span class="stat-add">+${added} added</span>
      <span class="stat-del">-${deleted} removed</span>
      <span class="stat-eq">${equal} unchanged</span>
    </div>`;

  return stats + '<div class="diff-lines">' + rows.join('') + '</div>';
}

function lineRow(cls, origNum, modNum, sign, content) {
  return `<div class="diff-line ${cls}">` +
    `<span class="line-num">${origNum}</span>` +
    `<span class="line-num">${modNum}</span>` +
    `<span class="line-sign">${sign}</span>` +
    `<span class="line-content">${content}</span>` +
    `</div>`;
}

function renderInlineDiff(diff, mode) {
  const sep = mode === 'words' ? '' : '';
  let html = '<div class="diff-lines"><div class="diff-line equal" style="flex-wrap:wrap;padding:8px">';
  diff.forEach(token => {
    const val = escHtml(token.value);
    if (token.type === 'equal') {
      html += val;
    } else if (token.type === 'delete') {
      html += `<span class="inline-del">${val}</span>`;
    } else {
      html += `<span class="inline-ins">${val}</span>`;
    }
    if (mode === 'words') html += sep;
  });
  html += '</div></div>';

  const added = diff.filter(t => t.type === 'insert').length;
  const deleted = diff.filter(t => t.type === 'delete').length;
  const stats = `<div class="diff-stats">
    <span class="stat-add">+${added} ${mode === 'chars' ? 'chars' : 'words'}</span>
    <span class="stat-del">-${deleted} ${mode === 'chars' ? 'chars' : 'words'}</span>
  </div>`;

  return stats + html;
}

function escHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}
