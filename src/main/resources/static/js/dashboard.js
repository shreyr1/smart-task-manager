document.addEventListener('DOMContentLoaded', () => {
    // Auth Check
    const token = localStorage.getItem('token');
    if (!token) {
        window.location.href = '../index.html';
        return;
    }

    const username = localStorage.getItem('username');
    document.getElementById('user-display').textContent = username;

    // DOM Elements
    const taskList = document.getElementById('task-list');
    const taskForm = document.getElementById('task-form');
    const taskModal = document.getElementById('task-modal');
    const addTaskBtn = document.getElementById('add-task-btn');
    const closeModal = document.getElementById('close-modal');
    const logoutBtn = document.getElementById('logout-btn');
    const searchInput = document.getElementById('search-input');
    const priorityFilter = document.getElementById('priority-filter');

    let allTasks = [];

    // Initialize
    fetchTasks();
    fetchSummary();

    // Fetch and Display Tasks
    async function fetchTasks() {
        try {
            allTasks = await api.getTasks();
            renderTasks(allTasks);
        } catch (err) {
            taskList.innerHTML = '<div class="auth-footer">Failed to load tasks.</div>';
        }
    }

    async function fetchSummary() {
        try {
            const summary = await api.getSummary();
            document.getElementById('total-tasks').textContent = summary.total;
            document.getElementById('completed-tasks').textContent = summary.completed;
            document.getElementById('pending-tasks').textContent = summary.pending;
        } catch (err) {
            console.error('Failed to load summary');
        }
    }

    function renderTasks(tasks) {
        if (tasks.length === 0) {
            taskList.innerHTML = '<div class="auth-footer">No tasks found. Add your first task!</div>';
            return;
        }

        taskList.innerHTML = tasks.map(task => `
            <div class="task-item priority-${task.priority}">
                <input type="checkbox" class="checkbox" ${task.completed ? 'checked' : ''} onchange="toggleTask(${task.id}, ${task.completed})">
                <div class="task-info">
                    <h4 style="${task.completed ? 'text-decoration: line-through; color: #999;' : ''}">${task.title}</h4>
                    <p>${task.description || 'No description'}</p>
                    <div class="task-meta">
                        Priority: ${task.priority} | Due: ${task.dueDate || 'No date'}
                    </div>
                </div>
                <div class="task-actions">
                    <button class="btn-icon" onclick="editTask(${task.id})">✎</button>
                    <button class="btn-icon delete" onclick="deleteTask(${task.id})">🗑</button>
                </div>
            </div>
        `).join('');
    }

    // Modal Logic
    addTaskBtn.onclick = () => {
        document.getElementById('modal-title').textContent = 'Add New Task';
        taskForm.reset();
        document.getElementById('task-id').value = '';
        taskModal.style.display = 'block';
    };

    closeModal.onclick = () => taskModal.style.display = 'none';
    window.onclick = (event) => {
        if (event.target == taskModal) taskModal.style.display = 'none';
    };

    // Form Submission (Create/Update)
    taskForm.onsubmit = async (e) => {
        e.preventDefault();
        const id = document.getElementById('task-id').value;
        const taskData = {
            title: document.getElementById('task-title').value,
            description: document.getElementById('task-desc').value,
            priority: document.getElementById('task-priority').value,
            dueDate: document.getElementById('task-date').value,
            completed: false
        };

        try {
            if (id) {
                // Update
                const existing = allTasks.find(t => t.id == id);
                taskData.completed = existing.completed;
                await api.updateTask(id, taskData);
            } else {
                // Create
                await api.createTask(taskData);
            }
            taskModal.style.display = 'none';
            fetchTasks();
            fetchSummary();
        } catch (err) {
            alert('Failed to save task');
        }
    };

    // Global functions for task actions (exposed to window for onclick)
    window.toggleTask = async (id, currentStatus) => {
        const task = allTasks.find(t => t.id == id);
        try {
            await api.updateTask(id, { ...task, completed: !currentStatus });
            fetchTasks();
            fetchSummary();
        } catch (err) {
            alert('Failed to update task');
        }
    };

    window.deleteTask = async (id) => {
        if (confirm('Are you sure you want to delete this task?')) {
            try {
                await api.deleteTask(id);
                fetchTasks();
                fetchSummary();
            } catch (err) {
                alert('Failed to delete task');
            }
        }
    };

    window.editTask = (id) => {
        const task = allTasks.find(t => t.id == id);
        document.getElementById('modal-title').textContent = 'Edit Task';
        document.getElementById('task-id').value = task.id;
        document.getElementById('task-title').value = task.title;
        document.getElementById('task-desc').value = task.description;
        document.getElementById('task-priority').value = task.priority;
        document.getElementById('task-date').value = task.dueDate || '';
        taskModal.style.display = 'block';
    };

    // Search & Filter
    searchInput.oninput = (e) => {
        const term = e.target.value.toLowerCase();
        const filtered = allTasks.filter(t => t.title.toLowerCase().includes(term));
        renderTasks(filtered);
    };

    priorityFilter.onchange = (e) => {
        const priority = e.target.value;
        if (priority === 'All') {
            renderTasks(allTasks);
        } else {
            const filtered = allTasks.filter(t => t.priority === priority);
            renderTasks(filtered);
        }
    };

    // Logout
    logoutBtn.onclick = () => {
        localStorage.clear();
        window.location.href = '../index.html';
    };
});
