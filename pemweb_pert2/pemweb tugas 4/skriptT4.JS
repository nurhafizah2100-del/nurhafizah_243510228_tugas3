const projectForm = document.getElementById('projectForm');
const inputJudul = document.getElementById('judul');
const inputKategori = document.getElementById('kategori');
const projectList = document.getElementById('project-list');

const defaultProjects = [
    { id: 1, title: "Exploratory Data Analysis (EDA)", category: "Bahan Utama: Python, Pandas" },
    { id: 2, title: "Optimasi Travel 0/1 Knapsack", category: "Bahan Utama: DP Algorithm" }
];

let projects = JSON.parse(localStorage.getItem('projects'));
if (!projects || projects.length === 0) {
    projects = defaultProjects;
    localStorage.setItem('projects', JSON.stringify(projects));
}

function renderProjects() {
    if (!projectList) return; 
    projectList.innerHTML = '';
    projects.forEach((project) => {
        const li = document.createElement('li');
        li.className = 'project-card';
        li.innerHTML = `
            <div>
                <div class="project-title">${project.title}</div>
                <span class="project-category">${project.category}</span>
            </div>
            <div class="project-actions">
                <button onclick="editProject(${project.id})" class="btn-edit">✏️ Edit</button>
                <button onclick="deleteProject(${project.id})" class="btn-delete">🗑️ Hapus</button>
            </div>
        `;
        projectList.appendChild(li);
    });
    localStorage.setItem('projects', JSON.stringify(projects));
}

if (projectForm) {
    projectForm.addEventListener('submit', (e) => {
        e.preventDefault(); 
        const titleValue = inputJudul.value.trim();
        const categoryValue = inputKategori.value.trim();
        if (titleValue === '' || categoryValue === '') return;
        const newProject = { id: Date.now(), title: titleValue, category: "Bahan Utama: " + categoryValue };
        projects.push(newProject);
        renderProjects(); 
        inputJudul.value = ''; inputKategori.value = ''; inputJudul.focus();
    });
}

window.deleteProject = (id) => {
    if(confirm('Yakin mau menghapus resep proyek ini? 🥺')) {
        projects = projects.filter(project => project.id !== id);
        renderProjects(); 
    }
};

window.editProject = (id) => {
    const projectToEdit = projects.find(project => project.id === id);
    if (!projectToEdit) return;
    const newTitle = prompt("Ganti Judul Proyek:", projectToEdit.title);
    const newCategory = prompt("Ganti Bahan Utama (Tools):", projectToEdit.category.replace("Bahan Utama: ", ""));
    if (newTitle !== null && newTitle.trim() !== "") projectToEdit.title = newTitle.trim();
    if (newCategory !== null && newCategory.trim() !== "") projectToEdit.category = "Bahan Utama: " + newCategory.trim();
    renderProjects(); 
};

// --- EFEK KETIK (BAKERY THEME) ---
const texts = ["Web Developer.", "UI/UX & Code Baker 👩‍🍳", "Mencampur Logika & Kreativitas ✨"];
let count = 0, index = 0, currentText = "", letter = "";

function type() {
    if (count === texts.length) count = 0; 
    currentText = texts[count];
    letter = currentText.slice(0, ++index);
    const typingElement = document.getElementById("typing-text");
    if (typingElement) typingElement.textContent = letter;
    if (letter.length === currentText.length) {
        count++; index = 0; setTimeout(type, 2000); 
    } else { setTimeout(type, 100); }
}

// --- DARK MODE (OVEN MODE) ---
const themeToggleBtn = document.getElementById('theme-toggle');
if (localStorage.getItem('theme') === 'dark') {
    document.body.classList.add('dark');
    if(themeToggleBtn) themeToggleBtn.innerHTML = '☀️ Terang';
}

if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
        document.body.classList.toggle('dark');
        if (document.body.classList.contains('dark')) {
            localStorage.setItem('theme', 'dark');
            themeToggleBtn.innerHTML = '☀️ Terang';
        } else {
            localStorage.setItem('theme', 'light');
            themeToggleBtn.innerHTML = '🌙 Oven Gelap';
        }
    });
}

// --- EFEK SPARKLE (BAHAN KUE & CHOCOCHIP) ---
const emojis = ["🍫", "🧈", "🧁", "🍰", "✨", "🍩", "🍪", "🥐", 
    "🥞", "🧇", "🍓", "🍒", "🍯", "🍮", "🍭", "🍬", 
    "🥨", "👩‍🍳", "💖", "🎀", "🥛", "🥧", "🍧", "🍨"];
document.addEventListener("click", function(e) {
    if(e.target.tagName === 'BUTTON' || e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
    const sparkle = document.createElement("div");
    sparkle.className = "sparkle";
    sparkle.innerText = emojis[Math.floor(Math.random() * emojis.length)];
    sparkle.style.left = (e.pageX - 10) + "px";
    sparkle.style.top = (e.pageY - 10) + "px";
    document.body.appendChild(sparkle);
    setTimeout(() => { sparkle.remove(); }, 800);
});

window.onload = () => { type(); renderProjects(); };