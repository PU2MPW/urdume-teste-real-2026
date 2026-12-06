import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const REQUIRED_SECTIONS = [
  { label: 'Visão geral', re: /^#{1,3}\s+\d*\.?\s*visão geral\b/im },
  { label: 'Requisitos funcionais', re: /^#{1,3}\s+\d*\.?\s*requisitos funcionais\b/im },
  { label: 'Critérios de aceite', re: /^#{1,3}\s+\d*\.?\s*critérios de aceite\b/im },
  { label: 'Fora de escopo', re: /^#{1,3}\s+\d*\.?\s*fora de escopo\b/im },
];

export function hasPlaceholders(text) {
  return Boolean(
    /^#{1,6}[^\n]*\[[^\]\n]{3,}\]/m.test(text) ||
    /^\[[^\]\n]{3,}\]\s*$/m.test(text),
  );
}

export function validateSpec(text) {
  const issues = [];
  if (typeof text !== 'string' || text.trim() === '') return { ok: false, issues: ['spec vazia'] };

  for (const section of REQUIRED_SECTIONS) {
    if (!section.re.test(text)) issues.push(`falta a seção "${section.label}"`);
  }
  if (!/^#{2,4}\s+\d*\.?\s*RF-\d+\b/m.test(text)) {
    issues.push('falta ao menos um requisito com ID RF-xx (ex: "### RF-01 — ...")');
  }
  if (!/^[-*]\s+\[[ xX]\]\s+\S+/m.test(text)) {
    issues.push('falta ao menos um critério de aceite verificável ("- [ ] ...")');
  }
  if (!/^#{1,2}\s+.+/m.test(text)) issues.push('falta um título no documento');

  // O template em branco passava nas regras acima — barra placeholders não preenchidos.
  if (hasPlaceholders(text)) issues.push('placeholders do template não foram preenchidos');

  return { ok: issues.length === 0, issues };
}

export function run(argv) {
  const asJson = argv.includes('--json');
  const file = argv.find((a) => !a.startsWith('--'));
  if (!file) {
    console.error('Uso: node scripts/validate-spec.js <arquivo.md> [--json]');
    process.exitCode = 2;
    return;
  }
  if (!fs.existsSync(file)) {
    console.error(`Arquivo não encontrado: ${file}`);
    process.exitCode = 2;
    return;
  }
  const result = validateSpec(fs.readFileSync(file, 'utf8'));
  if (asJson) {
    console.log(JSON.stringify({ file, ...result }, null, 2));
  } else if (result.ok) {
    console.log(`OK: ${file} atende ao contrato de spec.`);
  } else {
    console.error(`INVÁLIDA: ${file}`);
    for (const issue of result.issues) console.error(`  - ${issue}`);
  }
  if (!result.ok) process.exitCode = 1;
}

const invoked = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (invoked) run(process.argv.slice(2));
