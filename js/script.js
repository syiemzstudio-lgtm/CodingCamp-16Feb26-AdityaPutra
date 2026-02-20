// js/script.js

// Ambil elemen-elemen dari HTML
const taskInput = document.getElementById('taskInput');
const dateInput = document.getElementById('dateInput');
const addBtn = document.getElementById('addBtn');
const todoList = document.getElementById('todoList');
const filterSelect = document.getElementById('filterSelect');

// Array untuk menyimpan daftar tugas
let tasks = [];

// Fungsi untuk menyimpan tugas ke localStorage agar tidak hilang saat halaman di-refresh
function saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

// Fungsi untuk memuat tugas dari localStorage
function loadTasks() {
    const storedTasks = localStorage.getItem('tasks');
    if (storedTasks) {
        tasks = JSON.parse(storedTasks);
    }
}

// Fungsi untuk menampilkan tugas berdasarkan filter
function displayTasks() {
    const filter = filterSelect.value;
    todoList.innerHTML = '';

    let filteredTasks = [];
    if (filter === 'all') {
        filteredTasks = tasks;
    } else if (filter === 'completed') {
        filteredTasks = tasks.filter(task => task.completed);
    } else if (filter === 'uncompleted') {
        filteredTasks = tasks.filter(task => !task.completed);
    }

    // Urutkan dari yang terbaru (index terakhir) ke yang lama
    filteredTasks.reverse().forEach(task => {
        const li = document.createElement('li');
        li.className = `todo-item ${task.completed ? 'completed' : ''}`;
        li.dataset.id = task.id;

        li.innerHTML = `
            <span class="task-text">${task.text}</span>
            <span class="task-date">${task.date}</span>
            <button class="complete-btn" onclick="toggleComplete('${task.id}')">
                ${task.completed ? 'Batal' : 'Selesai'}
            </button>
            <button class="delete-btn" onclick="deleteTask('${task.id}')">Hapus</button>
        `;

        todoList.appendChild(li);
    });
}

// Fungsi untuk menambah tugas baru
function addTask() {
    const taskText = taskInput.value.trim();
    const taskDate = dateInput.value;

    // Validasi input
    if (!taskText) {
        alert('Tugas tidak boleh kosong!');
        return;
    }
    if (!taskDate) {
        alert('Tanggal harus dipilih!');
        return;
    }

    // Buat objek tugas baru
    const newTask = {
        id: Date.now().toString(), // ID unik berdasarkan timestamp
        text: taskText,
        date: taskDate,
        completed: false
    };

    tasks.push(newTask);
    saveTasks();
    
    // Reset input
    taskInput.value = '';
    dateInput.value = '';
    
    displayTasks();
}

// Fungsi untuk menghapus tugas
function deleteTask(id) {
    tasks = tasks.filter(task => task.id !== id);
    saveTasks();
    displayTasks();
}

// Fungsi untuk mengubah status selesai/belum
function toggleComplete(id) {
    const task = tasks.find(task => task.id === id);
    if (task) {
        task.completed = !task.completed;
        saveTasks();
        displayTasks();
    }
}

// Event listener untuk tombol tambah
addBtn.addEventListener('click', addTask);

// Event listener untuk input (tekan Enter)
taskInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        addTask();
    }
});

// Event listener untuk filter
filterSelect.addEventListener('change', displayTasks);

// Muat data saat halaman pertama kali dibuka
loadTasks();
displayTasks();

// Membuat fungsi-fungsi tersedia secara global (untuk onclick di HTML)
window.deleteTask = deleteTask;
window.toggleComplete = toggleComplete;