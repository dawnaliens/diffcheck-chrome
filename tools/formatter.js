// JSON formatter and minifier

function jsonFormat(input) {
  if (!input.trim()) return { error: 'Input is empty' };
  try {
    const parsed = JSON.parse(input);
    return { output: JSON.stringify(parsed, null, 2) };
  } catch (e) {
    return { error: e.message };
  }
}

function jsonMinify(input) {
  if (!input.trim()) return { error: 'Input is empty' };
  try {
    const parsed = JSON.parse(input);
    return { output: JSON.stringify(parsed) };
  } catch (e) {
    return { error: e.message };
  }
}
