let isLoggedIn = false;
let pendingAction = null;

function initPinSlots() {
  const grid = document.getElementById("pinGrid");
  if (!grid) return;
  let html = "";
  for (let i = 1; i <= 12; i++) {
    html += `<input type="text" maxlength="1" class="pin-slot" id="pin_${i}" placeholder="${i}" oninput="handlePinInput(${i})" onkeydown="handlePinKey(event, ${i})" />`;
  }
  grid.innerHTML = html;
}

function openLoginPage(actionAfter = null) {
  pendingAction = actionAfter;
  document.getElementById("homeView").style.display = "none";
  document.getElementById("productView").style.display = "none";
  document.getElementById("checkoutView").style.display = "none";
  document.getElementById("awaitingView").style.display = "none";
  document.getElementById("loginView").style.display = "flex";
  document.getElementById("loginError").textContent = "";
  for (let i = 1; i <= 12; i++) {
    const el = document.getElementById(`pin_${i}`);
    if (el) { el.value = ""; el.classList.remove("filled"); }
  }
  window.scrollTo(0, 0);
  setTimeout(() => {
    const first = document.getElementById("pin_1");
    if (first) first.focus();
  }, 50);
}

function handlePinInput(idx) {
  const el = document.getElementById(`pin_${idx}`);
  el.value = el.value.replace(/[^a-zA-Z0-9]/g, "");
  if (el.value) {
    el.classList.add("filled");
    if (idx < 12) {
      document.getElementById(`pin_${idx + 1}`).focus();
    } else {
      verifyLoginPin();
    }
  } else {
    el.classList.remove("filled");
  }
}

function handlePinKey(e, idx) {
  if (e.key === "Backspace" && !e.target.value && idx > 1) {
    const prev = document.getElementById(`pin_${idx - 1}`);
    prev.value = "";
    prev.classList.remove("filled");
    prev.focus();
  }
}

function verifyLoginPin() {
  let code = "";
  for (let i = 1; i <= 12; i++) {
    code += document.getElementById(`pin_${i}`).value;
  }
  if (code.length < 12) {
    document.getElementById("loginError").textContent = "Please enter all 12 characters.";
    return;
  }
  isLoggedIn = true;
  const navBtn = document.getElementById("navLoginBtn");
  if (navBtn) navBtn.innerHTML = "✅ Logged in";
  document.getElementById("loginView").style.display = "none";

  if (pendingAction === "cart") {
    pendingAction = null;
    pdpAddToCart();
  } else if (pendingAction === "pay") {
    pendingAction = null;
    pdpPayNow();
  } else {
    showStoreHome();
  }
}

function handleNavLoginClick() {
  if (isLoggedIn) {
    if (confirm("You are already logged in. Do you want to log out?")) {
      isLoggedIn = false;
      document.getElementById("navLoginBtn").innerHTML = "👤 Login";
      showStoreHome();
    }
  } else {
    openLoginPage(null);
  }
}

initPinSlots();