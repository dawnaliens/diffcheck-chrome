// Base64 encode / decode with Unicode support

function base64Encode(input) {
  if (!input) return { error: 'Input is empty' };
  try {
    // Use TextEncoder to handle Unicode correctly
    const bytes = new TextEncoder().encode(input);
    let binary = '';
    bytes.forEach(b => { binary += String.fromCharCode(b); });
    return { output: btoa(binary) };
  } catch (e) {
    return { error: e.message };
  }
}

function base64Decode(input) {
  if (!input) return { error: 'Input is empty' };
  try {
    const cleaned = input.trim().replace(/\s/g, '');
    const binary = atob(cleaned);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    return { output: new TextDecoder().decode(bytes) };
  } catch (e) {
    return { error: 'Invalid Base64 string' };
  }
}
