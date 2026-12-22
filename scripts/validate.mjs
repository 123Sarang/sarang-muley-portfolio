import { access, readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const htmlPath = path.join(root, 'public', 'index.html');
const html = await readFile(htmlPath, 'utf8');
const ids = new Set([...html.matchAll(/\bid=["']([^"']+)["']/g)].map((match) => match[1]));
const localReferences = [...html.matchAll(/\b(?:href|src)=["']([^"']+)["']/g)].map((match) => match[1]);
const errors = [];

for (const reference of localReferences) {
  if (/^(?:https?:|mailto:|tel:|#|data:|javascript:)/i.test(reference)) {
    if (reference.startsWith('#') && !ids.has(reference.slice(1))) {
      errors.push(`Broken in-page link: ${reference}`);
    }
    continue;
  }
  const assetPath = reference.split(/[?#]/, 1)[0];
  const relativePath = assetPath.startsWith('/')
    ? path.join(root, 'public', assetPath.slice(1))
    : path.join(path.dirname(htmlPath), assetPath);
  try {
    await access(relativePath);
  } catch {
    errors.push(`Missing local asset: ${reference}`);
  }
}

for (const required of ['Sarang Muley', '7.86', '61.09%', 'Zero-downtime hosting migrations', 'kubectl-ai', 'Ollama']) {
  if (!html.toLowerCase().includes(required.toLowerCase())) {
    errors.push(`Expected portfolio content is missing: ${required}`);
  }
}

if (/<(?:script|iframe)[^>]+src=["']http:/i.test(html)) {
  errors.push('Found a non-HTTPS external script or iframe.');
}

if (errors.length) {
  console.error(errors.map((error) => `ERROR: ${error}`).join('\n'));
  process.exitCode = 1;
} else {
  console.log(`Portfolio validation passed: ${localReferences.length} asset/navigation references checked.`);
}
