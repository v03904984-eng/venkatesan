document.addEventListener('DOMContentLoaded', () => {
    // Check Authentication
    const path = window.location.pathname;
    const isLoginPage = path.endsWith('index.html') || path.endsWith('/');
    const userSession = sessionStorage.getItem('devseed_auth');

    if (!isLoginPage && !userSession) {
        window.location.href = 'index.html';
        return;
    }

    if (isLoginPage && userSession) {
        window.location.href = 'dashboard.html';
        return;
    }

    // Apply Theme
    const settings = JSON.parse(localStorage.getItem('devseed_settings')) || { theme: 'light' };
    document.documentElement.setAttribute('data-theme', settings.theme);

    // Setup Sidebar Toggle
    const sidebarCollapse = document.getElementById('sidebarCollapse');
    if (sidebarCollapse) {
        sidebarCollapse.addEventListener('click', () => {
            document.getElementById('sidebar').classList.toggle('active');
            document.getElementById('content').classList.toggle('active');
        });
    }

    // Login Form Handler
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            const errorMsg = document.getElementById('loginError');

            if (email === 'admin@devseedlogic.com' && password === 'admin123') {
                sessionStorage.setItem('devseed_auth', 'true');
                window.location.href = 'dashboard.html';
            } else {
                errorMsg.style.display = 'block';
                errorMsg.textContent = 'Invalid login credentials.';
            }
        });
    }

    // Logout Handler
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', (e) => {
            e.preventDefault();
            sessionStorage.removeItem('devseed_auth');
            window.location.href = 'index.html';
        });
    }

    // Theme Toggle Handler
    const themeToggleBtn = document.getElementById('themeToggleBtn');
    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            const currentTheme = document.documentElement.getAttribute('data-theme');
            const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
            
            document.documentElement.setAttribute('data-theme', newTheme);
            settings.theme = newTheme;
            localStorage.setItem('devseed_settings', JSON.stringify(settings));
            
            // Update chart themes if any charts exist
            if (typeof Chart !== 'undefined') {
                Chart.defaults.color = newTheme === 'dark' ? '#e0e0e0' : '#333';
                // Trigger resize to force redraw
                window.dispatchEvent(new Event('resize'));
            }
        });
    }
});

function formatCurrency(value) {
    return '₹' + parseFloat(value).toLocaleString('en-IN', { maximumFractionDigits: 0 });
}

function formatNumber(value) {
    return parseFloat(value).toLocaleString('en-IN');
}
