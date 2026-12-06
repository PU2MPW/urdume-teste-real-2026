import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const PATTERNS = [
  { name: 'chave de API genérica', re: /(?:api[_-]?key|apikey|secret|access[_-]?token|auth[_-]?token|password|passwd|senha)\s*[:=]\s*['"`]?[A-Za-z0-9_\-./+=]{8,}['"`]?/i },
  { name: 'token OpenAI', re: /\bsk-[A-Za-z0-9_-]{16,}/ },
  { name: 'token GitHub', re: /\bgh[pousr]_[A-Za-z0-9]{30,}/ },
  { name: 'chave AWS', re: /\bAKIA[0-9A-Z]{16}/ },
  { name: 'chave privada', re: /-----BEGIN (?:RSA |EC |DSA |OPENSSH |PGP )?PRIVATE KEY-----/ },
  { name: 'URL com credenciais', re: /(?:postgres(?:ql)?|mysql|mongodb(?:\+srv)?|redis):\/\/[^:\s/"']+:[^@\s/"']+@/i },
];

const IGNORE_DIRS = new Set(['.git', 'node_modules', 'dist', 'build', 'coverage', '.playwright-mcp', '.next', 'vendor']);
const IGNORE_FILES = new Set(['package-lock.json', 'pnpm-lock.yaml', 'yarn.lock', 'check-secrets.js']);
const PLACEHOLDERS = /^(?:xxx+|example|placeholder|sua[-_ ]?chave|chave|token|senha|password|secret|<.*>|\.\.\.|\*+|0+|true|false|null|undefined)$/i;

export function scanText(text, filename = 'arquivo') {
  const findings = [];
  const lines = text.split(/\r?\n/);
  for (let i = 0; i < lines.length; i += 1) {
    const line = lines[i];
    if (line.includes('URDUME-ALLOW')) continue; // fixture de teste, marcada explicitamente
    for (const pattern of PATTERNS) {
      const match = line.match(pattern.re);
      if (!match) continue;
      const candidate = (match[1] || match[0]).replace(/^.*?[:=]\s*['"`]?|['"`]?$/g, '').trim();
      if (PLACEHOLDERS.test(candidate) || candidate.length < 8) continue;
      findings.push({ file: filename, line: i + 1, type: pattern.name, value: mask(candidate) });
    }
  }
  return findings;
}

function mask(value) {
  if (value.length <= 8) return '***';
  return `${value.slice(0, 3)}…${value.slice(-2)}`;
}

function walk(dir, root, findings) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    const rel = path.relative(root, full);
    if (entry.isDirectory()) {
      if (!IGNORE_DIRS.has(entry.name)) walk(full, root, findings);
      continue;
    }
    if (!entry.isFile() || IGNORE_FILES.has(entry.name)) continue;
    if (/^\.env(?:\.|$)/.test(entry.name) && !entry.name.endsWith('.example')) {
      findings.push({ file: rel, line: 0, type: 'arquivo .env versionado', value: entry.name });
      continue;
    }
    if (/\.(?:key|pem|pfx|p12)$/i.test(entry.name)) {
      findings.push({ file: rel, line: 0, type: 'arquivo de chave privada', value: entry.name });
      continue;
    }
    if (fs.statSync(full).size > 2_000_000) continue;
    findings.push(...scanText(fs.readFileSync(full, 'utf8'), rel));
  }
}

export function scanDirectory(root = process.cwd()) {
  const findings = [];
  if (!fs.existsSync(root)) throw new Error(`Pasta não encontrada: ${root}`);
  walk(root, root, findings);
  return findings;
}

export function run(argv) {
  const args = argv.filter((a) => a !== '--json');
  const asJson = argv.includes('--json');
  const root = args[0] || process.cwd();
  let findings;
  try {
    findings = scanDirectory(root);
  } catch (error) {
    console.error(String(error.message));
    process.exitCode = 2;
    return;
  }
  if (asJson) {
    console.log(JSON.stringify({ ok: findings.length === 0, findings }, null, 2));
  } else if (findings.length === 0) {
    console.log('OK: nenhum segredo encontrado.');
  } else {
    console.error(`BLOQUEADO: ${findings.length} possível(is) segredo(s) encontrado(s):`);
    for (const f of findings) console.error(`  ${f.file}${f.line ? `:${f.line}` : ''} — ${f.type} (${f.value})`);
    console.error('Corrija antes de commitar. Nunca versionar chaves, senhas ou .env.');
  }
  if (findings.length) process.exitCode = 1;
}

const invoked = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (invoked) run(process.argv.slice(2));
