let currentMode = 'login';
const BACKEND_ORIGIN = 'http://localhost:3005';
const AUTH_API = window.location.origin.includes(':3005')
    ? `${window.location.origin}/api/auth`
    : `${BACKEND_ORIGIN}/api/auth`;

export function showLogin() {
    const loginModal = document.getElementById('loginModal');
    setAuthMode('login');
    loginModal.style.display = 'flex';
}

export function closeLogin() {
    const loginModal = document.getElementById('loginModal');
    loginModal.style.display = 'none';
}

export function handleAuthClick() {
    const authBtn = document.getElementById('authBtn');
    if (authBtn && authBtn.textContent.includes('Đăng Xuất')) {
        handleSignOut();
        return;
    }
    showLogin();
}

export function setAuthMode(mode) {
    currentMode = mode;
    const title = document.getElementById('authModalTitle');
    const submitBtn = document.getElementById('authSubmitBtn');
    const confirmGroup = document.querySelector('.auth-confirm-password');
    const loginTab = document.getElementById('loginTab');
    const registerTab = document.getElementById('registerTab');

    if (mode === 'register') {
        title.textContent = 'Đăng Ký';
        submitBtn.textContent = 'Đăng Ký';
        confirmGroup.style.display = 'block';
        loginTab.classList.remove('active');
        registerTab.classList.add('active');
    } else {
        title.textContent = 'Đăng Nhập';
        submitBtn.textContent = 'Đăng Nhập';
        confirmGroup.style.display = 'none';
        loginTab.classList.add('active');
        registerTab.classList.remove('active');
    }
}

async function authRequest(endpoint, payload) {
    const response = await fetch(`${AUTH_API}/${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
    });

    const text = await response.text();
    let data;
    try {
        data = text ? JSON.parse(text) : {};
    } catch (error) {
        data = { error: text || 'Lỗi xác thực.' };
    }

    if (!response.ok) {
        throw new Error(data.error || response.statusText || 'Lỗi xác thực.');
    }
    return data;
}

export async function handleAuthSubmit(event) {
    event.preventDefault();
    const email = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value.trim();
    const confirmPassword = document.getElementById('authConfirmPassword').value.trim();
    const message = document.getElementById('loginMessage');

    if (!email || !password) {
        message.textContent = 'Vui lòng nhập email và mật khẩu.';
        message.style.color = '#d8000c';
        return;
    }

    if (currentMode === 'register' && password !== confirmPassword) {
        message.textContent = 'Mật khẩu xác nhận không khớp.';
        message.style.color = '#d8000c';
        return;
    }

    message.textContent = 'Đang xử lý...';
    message.style.color = '#333';

    try {
        if (currentMode === 'register') {
            const data = await authRequest('register', { email, password });
            message.textContent = `Đăng ký thành công: ${data.email}`;
            message.style.color = '#006400';
        } else {
            const data = await authRequest('login', { email, password });
            localStorage.setItem('authUser', JSON.stringify(data.user));
            updateAuthButton(true);
            message.textContent = `Đăng nhập thành công: ${data.user.email}`;
            message.style.color = '#006400';
        }
        setTimeout(() => closeLogin(), 800);
    } catch (error) {
        message.textContent = error.message || 'Đã xảy ra lỗi. Vui lòng thử lại.';
        message.style.color = '#d8000c';
    }
}

export function handleSignOut() {
    localStorage.removeItem('authUser');
    updateAuthButton(false);
    const message = document.getElementById('loginMessage');
    if (message) {
        message.textContent = 'Bạn đã đăng xuất.';
        message.style.color = '#333';
    }
}

function updateAuthButton(isLoggedIn = false) {
    const authBtn = document.getElementById('authBtn');
    if (!authBtn) return;
    authBtn.textContent = isLoggedIn ? 'Đăng Xuất' : 'Đăng Nhập';
}

export function initAuth() {
    const authUser = localStorage.getItem('authUser');
    updateAuthButton(Boolean(authUser));
}

window.showLogin = showLogin;
window.closeLogin = closeLogin;
window.handleAuthSubmit = handleAuthSubmit;
window.handleAuthClick = handleAuthClick;
window.setAuthMode = setAuthMode;
window.handleSignOut = handleSignOut;
