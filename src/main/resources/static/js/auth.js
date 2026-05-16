document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('login-form');
    const signupForm = document.getElementById('signup-form');
    const showSignup = document.getElementById('show-signup');
    const showLogin = document.getElementById('show-login');
    const loginCard = document.getElementById('login-card');
    const signupCard = document.getElementById('signup-card');

    // Toggle forms
    showSignup.addEventListener('click', (e) => {
        e.preventDefault();
        loginCard.classList.add('hidden');
        signupCard.classList.remove('hidden');
    });

    showLogin.addEventListener('click', (e) => {
        e.preventDefault();
        signupCard.classList.add('hidden');
        loginCard.classList.remove('hidden');
    });

    // Handle Login
    loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const username = document.getElementById('login-username').value;
        const password = document.getElementById('login-password').value;
        const errorDiv = document.getElementById('login-error');

        try {
            const data = await api.login(username, password);
            if (data.token) {
                localStorage.setItem('token', data.token);
                localStorage.setItem('username', data.username);
                window.location.href = 'pages/dashboard.html';
            } else {
                errorDiv.textContent = data.message || 'Login failed. Please check credentials.';
                errorDiv.style.display = 'block';
            }
        } catch (err) {
            errorDiv.textContent = 'An error occurred. Please try again later.';
            errorDiv.style.display = 'block';
        }
    });

    // Handle Signup
    signupForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const username = document.getElementById('signup-username').value;
        const email = document.getElementById('signup-email').value;
        const password = document.getElementById('signup-password').value;
        const errorDiv = document.getElementById('signup-error');
        const successDiv = document.getElementById('signup-success');

        errorDiv.style.display = 'none';
        successDiv.style.display = 'none';

        try {
            const res = await fetch('/api/auth/signup', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username, email, password })
            });
            const data = await res.json();

            if (res.ok) {
                successDiv.textContent = data.message + ' Please login.';
                successDiv.style.display = 'block';
                signupForm.reset();
            } else {
                // If it's a validation error, data will be an object like {field: message}
                if (typeof data === 'object' && !data.message) {
                    const errors = Object.values(data).join(', ');
                    errorDiv.textContent = 'Error: ' + errors;
                } else {
                    errorDiv.textContent = data.message || 'Signup failed.';
                }
                errorDiv.style.display = 'block';
            }
        } catch (err) {
            console.error('Signup error:', err);
            errorDiv.textContent = 'An error occurred. Please try again later.';
            errorDiv.style.display = 'block';
        }
    });

    // Check if already logged in
    if (localStorage.getItem('token')) {
        window.location.href = 'pages/dashboard.html';
    }
});
