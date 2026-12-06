import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const DEFAULT_BOARD = path.join(process.cwd(), 'kanban', 'board.json');

function makeId(prefix) {
  if (globalThis.crypto?.randomUUID) return `${prefix}-${globalThis.crypto.randomUUID()}`;
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export function normalizeBoard(board) {
  if (!board || typeof board !== 'object' || Array.isArray(board)) return board;
  return {
    ...board,
    columns: Array.isArray(board.columns) ? board.columns : [],
    cards: Array.isArray(board.cards)
      ? board.cards.map((card) => {
          if (!card || typeof card !== 'object') return card;
          const { column, created, ...rest } = card;
          return {
            ...rest,
            columnId: typeof rest.columnId === 'string' ? rest.columnId : (typeof column === 'string' ? column : null),
            specId: rest.specId ?? null,
            priority: ['baixa', 'media', 'alta'].includes(rest.priority) ? rest.priority : 'media',
            createdAt: rest.createdAt ?? created ?? new Date().toISOString(),
          };
        })
      : [],
  };
}

export function loadBoard(file = DEFAULT_BOARD) {
  if (!fs.existsSync(file)) throw new Error(`Quadro não encontrado: ${file}`);
  const board = normalizeBoard(JSON.parse(fs.readFileSync(file, 'utf8')));
  const issues = validateBoard(board);
  if (issues.length) throw new Error(`Quadro inválido: ${issues.join('; ')}`);
  return board;
}

export function saveBoard(board, file = DEFAULT_BOARD) {
  const issues = validateBoard(board);
  if (issues.length) throw new Error(`Quadro inválido: ${issues.join('; ')}`);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  const tmp = `${file}.tmp`;
  fs.writeFileSync(tmp, `${JSON.stringify(board, null, 2)}\n`, 'utf8');
  fs.renameSync(tmp, file);
  return board;
}

export function validateBoard(board) {
  const issues = [];
  if (!board || typeof board !== 'object' || Array.isArray(board)) return ['estrutura inválida'];
  if (board.version !== 1) issues.push('version deve ser 1');
  if (!Array.isArray(board.columns) || board.columns.length === 0) {
    issues.push('columns deve ter ao menos uma coluna');
    return issues;
  }
  const ids = new Set();
  for (const col of board.columns) {
    if (!col || typeof col.id !== 'string' || !col.name) issues.push('coluna sem id/nome');
    if (ids.has(col.id)) issues.push(`coluna duplicada: ${col.id}`);
    ids.add(col.id);
    if (col.limit !== null && col.limit !== undefined && (!Number.isInteger(col.limit) || col.limit < 1)) {
      issues.push(`limite inválido na coluna ${col.id}`);
    }
  }
  if (!Array.isArray(board.cards)) issues.push('cards deve ser um array');
  else {
    for (const card of board.cards) {
      if (!card || typeof card.id !== 'string' || !card.title) issues.push('cartão sem id/título');
      if (card && !ids.has(card.columnId)) issues.push(`cartão ${card.id} em coluna inexistente`);
    }
  }
  return issues;
}

export function addCard(board, { title, columnId = 'backlog', specId = null, priority = 'media' }) {
  if (typeof title !== 'string' || title.trim() === '') throw new Error('Informe o título da tarefa.');
  if (!board.columns.some((c) => c.id === columnId)) throw new Error(`Coluna inexistente: ${columnId}`);
  const card = {
    id: makeId('task'),
    columnId,
    title: title.trim(),
    specId: specId || null,
    priority: ['baixa', 'media', 'alta'].includes(priority) ? priority : 'media',
    createdAt: new Date().toISOString(),
  };
  board.cards.push(card);
  return card;
}

export function moveCard(board, cardId, columnId) {
  const card = board.cards.find((c) => c.id === cardId || c.id.startsWith(cardId));
  if (!card) throw new Error(`Tarefa não encontrada: ${cardId}`);
  if (!board.columns.some((c) => c.id === columnId)) throw new Error(`Coluna inexistente: ${columnId}`);
  card.columnId = columnId;
  return card;
}

export function removeCard(board, cardId) {
  const index = board.cards.findIndex((c) => c.id === cardId || c.id.startsWith(cardId));
  if (index === -1) throw new Error(`Tarefa não encontrada: ${cardId}`);
  return board.cards.splice(index, 1)[0];
}

function formatList(board) {
  const lines = [];
  for (const col of board.columns) {
    const cards = board.cards.filter((c) => c.columnId === col.id);
    const wip = col.limit ? ` (limite ${col.limit}${cards.length > col.limit ? ' EXCEDIDO' : ''})` : '';
    lines.push(`${col.name} [${col.id}] — ${cards.length}${wip}`);
    for (const card of cards) lines.push(`  ${card.id.slice(0, 18)}  ${card.title}${card.specId ? `  (${card.specId})` : ''}`);
  }
  return lines.join('\n');
}

function parseFlags(argv) {
  const flags = {};
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg.startsWith('--')) {
      const key = arg.slice(2);
      const next = argv[i + 1];
      if (next !== undefined && !next.startsWith('--')) {
        flags[key] = next;
        i += 1;
      } else flags[key] = true;
    }
  }
  return flags;
}

export function run(argv) {
  const [command, ...rest] = argv;
  const flags = parseFlags(rest);
  const file = flags.file || DEFAULT_BOARD;

  if (command === 'init') {
    const template = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'templates', 'board-template.json');
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.copyFileSync(template, file);
    console.log(`Quadro criado em ${file}`);
    return;
  }

  const board = loadBoard(file);
  if (command === 'list' || command === undefined) {
    console.log(formatList(board));
    return;
  }
  if (command === 'board') {
    console.log(JSON.stringify(board, null, 2));
    return;
  }
  if (command === 'add') {
    const positional = rest.filter((a) => !a.startsWith('--'));
    const card = addCard(board, {
      title: flags.title || positional[0],
      columnId: flags.column || 'backlog',
      specId: flags.spec || null,
      priority: flags.priority || 'media',
    });
    saveBoard(board, file);
    console.log(`Tarefa criada: ${card.id} — ${card.title}`);
    return;
  }
  if (command === 'move') {
    const [cardId, columnId] = rest.filter((a) => !a.startsWith('--'));
    const card = moveCard(board, cardId, columnId);
    saveBoard(board, file);
    console.log(`Tarefa ${card.id} → ${columnId}`);
    return;
  }
  if (command === 'remove') {
    const cardId = rest.find((a) => !a.startsWith('--'));
    const card = removeCard(board, cardId);
    saveBoard(board, file);
    console.log(`Tarefa removida: ${card.id}`);
    return;
  }
  console.error(`Comando desconhecido: ${command}. Use: init | list | board | add | move | remove`);
  process.exitCode = 1;
}

const invoked = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (invoked) run(process.argv.slice(2));
