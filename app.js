const STORAGE_KEY = 'habitos-v1';

function today() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function newId() {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) return crypto.randomUUID();
  return 'h-' + Date.now() + '-' + Math.random().toString(36).slice(2);
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw === null) return { version: 1, habits: [] };
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || parsed.version !== 1 || !Array.isArray(parsed.habits)) {
      throw new Error('schema');
    }
    return parsed;
  } catch (e) {
    return null; // sinaliza corrupção
  }
}

function saveState(state) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function calcStreak(completions) {
  const set = new Set(completions);
  const todayStr = today();
  if (!set.has(todayStr)) return 0;
  let count = 0;
  const d = new Date();
  while (true) {
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    const key = `${y}-${m}-${day}`;
    if (set.has(key)) { count++; d.setDate(d.getDate() - 1); }
    else break;
  }
  return count;
}

function last7Days() {
  const out = [];
  const d = new Date();
  for (let i = 6; i >= 0; i--) {
    const x = new Date(d);
    x.setDate(d.getDate() - i);
    const y = x.getFullYear();
    const m = String(x.getMonth() + 1).padStart(2, '0');
    const day = String(x.getDate()).padStart(2, '0');
    out.push(`${y}-${m}-${day}`);
  }
  return out;
}

let state = loadState();
let corrupted = state === null;
if (corrupted) state = { version: 1, habits: [] };

const listEl = document.getElementById('list');
const bannerEl = document.getElementById('banner');

function render() {
  if (corrupted) {
    bannerEl.hidden = false;
    bannerEl.textContent = 'Não foi possível carregar seus dados. Estado vazio restaurado.';
  } else {
    bannerEl.hidden = true;
  }
  listEl.textContent = '';
  if (state.habits.length === 0) {
    const empty = document.createElement('div');
    empty.className = 'empty';
    const p = document.createElement('p');
    p.textContent = 'Nenhum hábito ainda';
    empty.appendChild(p);
    const btn = document.createElement('button');
    btn.className = 'primary';
    btn.type = 'button';
    btn.textContent = 'Criar primeiro hábito';
    btn.addEventListener('click', openModal);
    empty.appendChild(btn);
    listEl.appendChild(empty);
    return;
  }
  state.habits.forEach(habit => {
    const card = document.createElement('div');
    card.className = 'card';
    const row = document.createElement('div');
    row.className = 'row';
    const cb = document.createElement('input');
    cb.type = 'checkbox';
    cb.checked = habit.completions.includes(today());
    cb.setAttribute('aria-label', 'Feito hoje: ' + habit.name);
    cb.addEventListener('change', () => {
      if (cb.checked) {
        if (!habit.completions.includes(today())) habit.completions.push(today());
      } else {
        habit.completions = habit.completions.filter(d => d !== today());
      }
      saveState(state);
      render();
    });
    const name = document.createElement('span');
    name.className = 'habit-name';
    name.textContent = habit.name;
    const streak = document.createElement('span');
    streak.className = 'streak';
    streak.textContent = 'streak: ' + calcStreak(habit.completions);
    row.appendChild(cb);
    row.appendChild(name);
    row.appendChild(streak);
    card.appendChild(row);

    const hist = document.createElement('div');
    hist.className = 'history';
    last7Days().forEach(day => {
      const cell = document.createElement('div');
      cell.className = 'day';
      if (day === today()) cell.classList.add('today');
      if (habit.completions.includes(day)) cell.classList.add('done');
      cell.textContent = day.slice(8);
      hist.appendChild(cell);
    });
    card.appendChild(hist);
    listEl.appendChild(card);
  });
}

let modalOpen = false;
function openModal() {
  if (modalOpen) return;
  modalOpen = true;
  const backdrop = document.createElement('div');
  backdrop.className = 'modal-backdrop';
  const modal = document.createElement('div');
  modal.className = 'modal';
  const h2 = document.createElement('h2');
  h2.textContent = 'Novo hábito';
  modal.appendChild(h2);
  const label = document.createElement('label');
  label.textContent = 'Nome do hábito';
  modal.appendChild(label);
  const input = document.createElement('input');
  input.className = 'field';
  input.type = 'text';
  input.maxLength = 60;
  modal.appendChild(input);
  const counter = document.createElement('div');
  counter.className = 'counter';
  counter.textContent = '0/60';
  modal.appendChild(counter);
  const err = document.createElement('div');
  err.className = 'errmsg';
  err.setAttribute('role', 'alert');
  modal.appendChild(err);
  const actions = document.createElement('div');
  actions.className = 'row';
  const cancel = document.createElement('button');
  cancel.type = 'button';
  cancel.textContent = 'Cancelar';
  const create = document.createElement('button');
  create.type = 'button';
  create.className = 'primary';
  create.textContent = 'Criar';
  create.disabled = true;
  actions.appendChild(cancel);
  actions.appendChild(create);
  modal.appendChild(actions);
  backdrop.appendChild(modal);
  document.body.appendChild(backdrop);

  function close() { backdrop.remove(); modalOpen = false; }
  function validate() {
    const v = input.value.trim();
    counter.textContent = input.value.length + '/60';
    if (v.length === 0) { err.textContent = 'Nome não pode ser vazio'; create.disabled = true; }
    else if (v.length > 60) { err.textContent = 'Máximo 60 caracteres'; create.disabled = true; }
    else { err.textContent = ''; create.disabled = false; }
  }
  input.addEventListener('input', validate);
  cancel.addEventListener('click', close);
  backdrop.addEventListener('click', e => { if (e.target === backdrop) close(); });
  document.addEventListener('keydown', function esc(e) { if (e.key === 'Escape') { close(); document.removeEventListener('keydown', esc); } });
  create.addEventListener('click', () => {
    const v = input.value.trim();
    if (v.length === 0 || v.length > 60) return;
    state.habits.push({ id: newId(), name: v, createdAt: today(), completions: [] });
    saveState(state);
    close();
    render();
  });
  input.focus();
}

document.getElementById('btn-new').addEventListener('click', openModal);

render();