const API_BASE_URL = '/api';

const api = {
    // Helper to get auth headers
    getHeaders: () => {
        const token = localStorage.getItem('token');
        return {
            'Content-Type': 'application/json',
            ...(token ? { 'Authorization': `Bearer ${token}` } : {})
        };
    },

    // Auth endpoints
    login: (username, password) => {
        return fetch(`${API_BASE_URL}/auth/signin`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, password })
        }).then(res => res.json());
    },

    signup: (username, email, password) => {
        return fetch(`${API_BASE_URL}/auth/signup`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, email, password })
        }).then(res => res.json());
    },

    // Task endpoints
    getTasks: () => {
        return fetch(`${API_BASE_URL}/tasks`, {
            headers: api.getHeaders()
        }).then(res => res.json());
    },

    getSummary: () => {
        return fetch(`${API_BASE_URL}/tasks/summary`, {
            headers: api.getHeaders()
        }).then(res => res.json());
    },

    createTask: (task) => {
        return fetch(`${API_BASE_URL}/tasks`, {
            method: 'POST',
            headers: api.getHeaders(),
            body: JSON.stringify(task)
        }).then(res => res.json());
    },

    updateTask: (id, task) => {
        return fetch(`${API_BASE_URL}/tasks/${id}`, {
            method: 'PUT',
            headers: api.getHeaders(),
            body: JSON.stringify(task)
        }).then(res => res.json());
    },

    deleteTask: (id) => {
        return fetch(`${API_BASE_URL}/tasks/${id}`, {
            method: 'DELETE',
            headers: api.getHeaders()
        }).then(res => res.json());
    }
};
