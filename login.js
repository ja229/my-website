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
  }
}

function handleSafeLogin(event) {
  event.preventDefault();
  const email = document.getElementById('loginEmail').value.trim();
  const discord = document.getElementById('loginDiscord').value.trim();
  const otp = document.getElementById('loginOtp').value.trim();
  const errorEl = document.getElementById('loginError');

  if (!email.includes('@') || !discord || !/^\d{6}$/.test(otp)) {
    errorEl.textContent = 'Please enter a valid email, Discord username, and 6-digit code.';
    return;
  }

  errorEl.textContent = '';
  localStorage.setItem('es_user_email', email);
  localStorage.setItem('es_user_discord', discord);

  const navBtn = document.getElementById('navLoginBtn');
  if (navBtn) navBtn.textContent = '👤 ' + discord;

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
  const savedDiscord = localStorage.getItem('es_user_discord');
  const navBtn = document.getElementById('navLoginBtn');
  if (savedDiscord && navBtn) {
    navBtn.textContent = '👤 ' + savedDiscord;
  }
});
