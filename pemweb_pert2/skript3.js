const todoInput = document.getElementById('todo-input');
const addBtn = document.getElementById('add-btn');
const todoList = document.getElementById('todo-list');

let todos = JSON.parse(localStorage.getItem('todos')) || [];

function renderTodos() {
    if (!todoList) return; 
    todoList.innerHTML = '';

    todos.forEach((todo) => {
        const li = document.createElement('li');
        li.className = `todo-item ${todo.completed ? 'completed' : 'normal'}`;

        li.innerHTML = `
            <span class="todo-text ${todo.completed ? 'done' : ''}" onclick="toggleTodo(${todo.id})">
                ${todo.text}
            </span>
            <button onclick="deleteTodo(${todo.id})" class="todo-delete-btn">&times;</button>
        `;
        todoList.appendChild(li);
    });

    localStorage.setItem('todos', JSON.stringify(todos));
}

function addTodo() {
    const value = todoInput.value.trim();
    if (value === '') return;

    const newTodo = { id: Date.now(), text: value, completed: false };
    todos.push(newTodo);
    renderTodos();
    todoInput.value = '';
    todoInput.focus();
}

if (addBtn) addBtn.addEventListener('click', addTodo);
if (todoInput) {
    todoInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') addTodo();
    });
}

window.toggleTodo = (id) => {
    todos = todos.map(todo => {
        if (todo.id === id) return { ...todo, completed: !todo.completed };
        return todo;
    });
    renderTodos();
};

window.deleteTodo = (id) => {
    todos = todos.filter(todo => todo.id !== id);
    renderTodos();
};

renderTodos();

// FUNGSI DARK MODE
const themeToggleBtn = document.getElementById('theme-toggle');

// 1. Cek apakah user sudah pernah memilih tema sebelumnya
if (localStorage.getItem('theme') === 'dark') {
    document.body.classList.add('dark');
    themeToggleBtn.innerHTML = '☀️ Sun';
}

themeToggleBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark');
    
    // 2. Simpan status tema ke localStorage
    if (document.body.classList.contains('dark')) {
        localStorage.setItem('theme', 'dark');
        themeToggleBtn.innerHTML = '☀️ Sun';
    } else {
        localStorage.setItem('theme', 'light');
        themeToggleBtn.innerHTML = '🌙 Moon';
    }
});