const OVERRIDE_KEY = 'urdume-kanban-overrides:v1';
const boardEl = document.querySelector('#board');
const projectEl = document.querySelector('#project-name');
const messageEl = document.querySelector('#mensagem');

let board = null;
let overrides = {};

function readOverrides() {
  try {
    return JSON.parse(localStorage.getItem(OVERRIDE_KEY) || '{}');
  } catch {
    return {};
  }
}

function saveOverrides() {
  localStorage.setItem(OVERRIDE_KEY, JSON.stringify(overrides));
}

function say(text, erro = false) {
  messageEl.textContent = text;
  messageEl.classList.toggle('erro', erro);
}

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

async function load() {
  const response = await fetch('board.json', { cache: 'no-store' });
  if (!response.ok) throw new Error(`board.json: HTTP ${response.status}`);
  board = await response.json();
  overrides = readOverrides();
  projectEl.textContent = board.project || 'sem nome';
}

function render() {
  boardEl.replaceChildren();
  for (const col of board.columns) {
    const cards = board.cards.filter((c) => (overrides[c.id] || c.columnId) === col.id);
    const section = el('section', 'coluna');
    if (col.limit && cards.length > col.limit) section.classList.add('excedida');

    const title = el('h2');
    title.append(el('span', null, col.name), el('small', null, col.limit ? `${cards.length}/${col.limit}` : String(cards.length)));
    section.append(title);

    for (const card of cards) {
      const item = el('article', 'cartao');
      item.append(el('h3', null, card.title));
      item.append(el('div', 'meta', [card.specId || 'sem spec', card.priority || 'media'].join(' · ')));

      const select = el('select');
      select.setAttribute('aria-label', `Mover ${card.title}`);
      for (const target of board.columns) {
        const option = el('option', null, target.name);
        option.value = target.id;
        if (target.id === col.id) option.selected = true;
        select.append(option);
      }
      select.addEventListener('change', () => {
        overrides[card.id] = select.value;
        saveOverrides();
        render();
        say(`Local: ${card.title} → ${select.value}. Para gravar: node scripts/kanban.js move ${card.id} ${select.value}`);
      });
      item.append(select);
      section.append(item);
    }
    boardEl.append(section);
  }
}

document.querySelector('#reload').addEventListener('click', async () => {
  try {
    await load();
    render();
    say('Quadro recarregado do arquivo.');
  } catch (error) {
    say(String(error.message), true);
  }
});

document.querySelector('#reset').addEventListener('click', () => {
  overrides = {};
  saveOverrides();
  render();
  say('Alterações locais descartadas.');
});

try {
  await load();
  render();
} catch (error) {
  say(`Falha ao carregar: ${error.message}. Sirva a pasta com um servidor estático (npx serve .).`, true);
}
