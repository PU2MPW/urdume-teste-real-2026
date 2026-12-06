import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const SCAFFOLD = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const HARNESS_DIRS = {
  opencode: '.opencode/skills',
  claude: '.claude/skills',
  codex: '.codex/skills',
  cursor: '.cursor/skills',
};

function copyIfAbsent(src, dest, force, label) {
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  if (fs.existsSync(dest) && !force) return `mantido: ${label}`;
  fs.copyFileSync(src, dest);
  return `criado: ${label}`;
}

function copyDir(src, dest, force) {
  fs.mkdirSync(dest, { recursive: true });
  const actions = [];
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const from = path.join(src, entry.name);
    const to = path.join(dest, entry.name);
    if (entry.isDirectory()) actions.push(...copyDir(from, to, force));
    else actions.push(copyIfAbsent(from, to, force, path.relative(process.cwd(), to)));
  }
  return actions;
}

export function initProject(argv) {
  const target = argv.find((a) => !a.startsWith('--')) || '.';
  const harnessFlag = argv.find((a) => a.startsWith('--harness='));
  const harnessIndex = argv.indexOf('--harness');
  const harness = harnessFlag?.split('=')[1] || (harnessIndex >= 0 ? argv[harnessIndex + 1] : 'opencode');
  const force = argv.includes('--force');

  if (!HARNESS_DIRS[harness]) throw new Error(`Harness desconhecido: ${harness}. Use ${Object.keys(HARNESS_DIRS).join(', ')}.`);
  const root = path.resolve(target);
  fs.mkdirSync(root, { recursive: true });

  const actions = [];
  actions.push(copyIfAbsent(path.join(SCAFFOLD, 'templates', 'spec-template.md'), path.join(root, 'SPEC.md'), force, 'SPEC.md'));
  actions.push(copyIfAbsent(path.join(SCAFFOLD, 'templates', 'plano-template.md'), path.join(root, 'PLANO.md'), force, 'PLANO.md'));
  actions.push(copyIfAbsent(path.join(SCAFFOLD, 'AGENTS.md'), path.join(root, 'AGENTS.md'), force, 'AGENTS.md'));
  actions.push(copyIfAbsent(path.join(SCAFFOLD, 'templates', 'board-template.json'), path.join(root, 'kanban', 'board.json'), force, 'kanban/board.json'));

  for (const file of ['index.html', 'styles.css', 'app.js']) {
    actions.push(copyIfAbsent(path.join(SCAFFOLD, 'kanban', file), path.join(root, 'kanban', file), force, `kanban/${file}`));
  }

  const skillsDest = path.join(root, HARNESS_DIRS[harness]);
  actions.push(...copyDir(path.join(SCAFFOLD, 'skills'), skillsDest, force));

  // As skills referenciam estes scripts — sem eles o projeto gerado não funciona.
  actions.push(...copyDir(path.join(SCAFFOLD, 'scripts'), path.join(root, 'scripts'), force));
  actions.push(...copyDir(path.join(SCAFFOLD, 'templates'), path.join(root, 'templates'), force));
  actions.push(...copyDir(path.join(SCAFFOLD, 'teacher'), path.join(root, 'teacher'), force));
  actions.push(...copyDir(path.join(SCAFFOLD, 'security'), path.join(root, 'security'), force));
  actions.push(copyIfAbsent(path.join(SCAFFOLD, 'templates', 'gitignore-template'), path.join(root, '.gitignore'), force, '.gitignore'));

  fs.mkdirSync(path.join(root, 'specs'), { recursive: true });
  actions.push(copyIfAbsent(path.join(SCAFFOLD, 'specs', 'README.md'), path.join(root, 'specs', 'README.md'), force, 'specs/README.md'));

  return { root, harness, actions };
}

export function run(argv) {
  try {
    const { root, harness, actions } = initProject(argv);
    console.log(`Urdume inicializado em ${root} (harness: ${harness})`);
    for (const action of actions) console.log(`  ${action}`);
    console.log('\nPróximo passo: rode /urdume:planejar com a sua ideia.');
  } catch (error) {
    console.error(String(error.message));
    process.exitCode = 1;
  }
}

const invoked = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (invoked) run(process.argv.slice(2));
