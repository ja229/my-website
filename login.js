function handleNavLoginClick() {
  const views = ['homeView', 'productView', 'checkoutView', 'awaitingView'];
  views.forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.style.display = 'none';
  });

  const loginView = document.getElementById('loginView');
  if (loginView) {
    loginView.classList.remove('closing');
    loginView.style.display = 'flex';
    const input = document.getElementById('singleAccessCode');
    if (input) setTimeout(() => input.focus(), 100);
  }
}

function handleSingleCodeLogin(event) {
  event.preventDefault();
  const input = document.getElementById('singleAccessCode');
  const errorEl = document.getElementById('loginError');
  const code = input.value.trim();

  if (!code || /\s/.test(code) || code.length < 3) {
    errorEl.textContent = 'Please enter a single word (at least 3 characters, no spaces).';
    return;
  }

  errorEl.textContent = '';
  localStorage.setItem('es_session_unlocked', 'true');

  const navBtn = document.getElementById('navLoginBtn');
  if (navBtn) navBtn.textContent = '👤 Unlocked';

  closeLoginWithAnimation();
}

function closeLoginWithAnimation() {
  const loginView = document.getElementById('loginView');
  if (!loginView) return;

  loginView.classList.add('closing');
  setTimeout(() => {
    loginView.style.display = 'none';
    loginView.classList.remove('closing');
    if (typeof showStoreHome === 'function') showStoreHome();
  }, 220);
}

window.addEventListener('DOMContentLoaded', () => {
  if (localStorage.getItem('es_session_unlocked') === 'true') {
    const navBtn = document.getElementById('navLoginBtn');
    if (navBtn) navBtn.textContent = '👤 Unlocked';
  }
});
function handleNavLoginClick() {
  const views = ['homeView', 'productView', 'checkoutView', 'awaitingView'];
  views.forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.style.display = 'none';
  });

  const loginView = document.getElementById('loginView');
  if (loginView) {
    loginView.classList.remove('closing');
    loginView.style.display = 'flex';
    const input = document.getElementById('singleAccessCode');
    if (input) setTimeout(() => input.focus(), 100);
  }
}

function handleSingleCodeLogin(event) {
  event.preventDefault();
  const input = document.getElementById('singleAccessCode');
  const errorEl = document.getElementById('loginError');
  const code = input.value.trim();

  if (!code || /\s/.test(code) || code.length < 3) {
    errorEl.textContent = 'Please enter a single word (at least 3 characters, no spaces).';
    return;
  }

  errorEl.textContent = '';
  localStorage.setItem('es_session_unlocked', 'true');

  const navBtn = document.getElementById('navLoginBtn');
  if (navBtn) navBtn.textContent = '👤 Unlocked';

  closeLoginWithAnimation();
}

function closeLoginWithAnimation() {
  const loginView = document.getElementById('loginView');
  if (!loginView) return;

  loginView.classList.add('closing');
  setTimeout(() => {
    loginView.style.display = 'none';
    loginView.classList.remove('closing');
    if (typeof showStoreHome === 'function') showStoreHome();
  }, 220);
}

window.addEventListener('DOMContentLoaded', () => {
  if (localStorage.getItem('es_session_unlocked') === 'true') {
    const navBtn = document.getElementById('navLoginBtn');
    if (navBtn) navBtn.textContent = '👤 Unlocked';
  }
});
