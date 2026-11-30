const form = document.getElementById('taskForm');
const input = document.getElementById('taskInput');
const list = document.getElementById('taskList');
const count = document.getElementById('count');
const empty = document.getElementById('empty');
let tasks = JSON.parse(localStorage.getItem('taskflowTasks') || '[]');
let filter = 'all';

function save() { localStorage.setItem('taskflowTasks', JSON.stringify(tasks)); }
function render() {
  list.innerHTML = '';
  const shown = tasks.filter(t => filter === 'all' || (filter === 'active' && !t.done) || (filter === 'done' && t.done));
  empty.style.display = shown.length ? 'none' : 'block';
  shown.forEach(task => {
    const li = document.createElement('li');
    if (task.done) li.classList.add('completed');
    const toggle = document.createElement('button');
    toggle.className = 'toggle';
    toggle.setAttribute('aria-label', task.done ? 'Mark as pending' : 'Mark as completed');
    toggle.textContent = task.done ? '✓' : '';
    toggle.addEventListener('click', () => { task.done = !task.done; save(); render(); });
    const text = document.createElement('span');
    text.className = 'task-text';
    text.textContent = task.text;
    const del = document.createElement('button');
    del.className = 'delete';
    del.setAttribute('aria-label', 'Delete task');
    del.textContent = '×';
    del.addEventListener('click', () => { tasks = tasks.filter(t => t.id !== task.id); save(); render(); });
    li.append(toggle, text, del);
    list.appendChild(li);
  });
  const remaining = tasks.filter(t => !t.done).length;
  count.textContent = `${remaining} task${remaining === 1 ? '' : 's'} left`;
}
form.addEventListener('submit', event => {
  event.preventDefault();
  const text = input.value.trim();
  if (!text) return;
  tasks.unshift({id: Date.now(), text, done:false});
  input.value = '';
  save(); render();
});
document.querySelectorAll('.filter').forEach(btn => btn.addEventListener('click', () => {
  filter = btn.dataset.filter;
  document.querySelectorAll('.filter').forEach(b => b.classList.toggle('active', b === btn));
  render();
}));
document.getElementById('clearDone').addEventListener('click', () => {
  tasks = tasks.filter(t => !t.done);
  save(); render();
});
render();
