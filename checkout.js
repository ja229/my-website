const WALLETS = {
  USDC: "0x71C7656EC7ab88b098defB751B7401B5f6d8976F (ERC20 / Polygon)",
  USDT: "TQn9Y2khEsLJW1ChVWFMSMeRDow5KcbLSE (TRC20)",
  BTC: "bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh",
  ETH: "0x71C7656EC7ab88b098defB751B7401B5f6d8976F",
  PYUSD: "0x71C7656EC7ab88b098defB751B7401B5f6d8976F (ERC20)",
  LTC: "ltc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh"
};

let chkEmail = "";
let chkMethod = "Crypto Express";
let chkOrderId = "";

function checkout() {
  if (cart.length === 0) return alert("Add an item to your cart first!");
  closeCart();
  document.getElementById("homeView").style.display = "none";
  document.getElementById("productView").style.display = "none";
  document.getElementById("awaitingView").style.display = "none";
  document.getElementById("checkoutView").style.display = "block";
  window.scrollTo(0, 0);
  renderCheckoutSummary();
}

function renderCheckoutSummary() {
  const subtotal = cart.reduce((s, i) => s + i.amount, 0);
  document.getElementById("chkItemsList").innerHTML = cart.map(item => `
    <div style="display:flex;justify-content:space-between;align-items:center;padding:10px 0;border-bottom:1px solid #2c2c2c;">
      <div>
        <div style="font-weight:700;font-size:0.9rem;">${item.name}</div>
        <div style="font-size:0.8rem;color:#9ca3af;">$${item.amount.toFixed(2)} USD</div>
      </div>
      <div style="font-weight:700;">$${item.amount.toFixed(2)}</div>
    </div>
  `).join("");
  document.getElementById("chkSubtotal").textContent = `$${subtotal.toFixed(2)}`;
  document.getElementById("chkDue").textContent = `$${subtotal.toFixed(2)}`;
  document.getElementById("chkPayBtn").textContent = `🔒 Pay $${subtotal.toFixed(2)}`;
}

function confirmCheckoutEmail() {
  const input = document.getElementById("chkEmailInput").value.trim().toLowerCase();
  const err = document.getElementById("chkEmailError");
  if (!input.includes("@") || !input.includes(".com")) {
    err.style.display = "block";
    return;
  }
  err.style.display = "none";
  chkEmail = input;
  document.getElementById("step1Circle").classList.add("done");
  document.getElementById("step1Circle").textContent = "✓";
  document.getElementById("step1InputWrap").style.display = "none";
  document.getElementById("step1DoneWrap").style.display = "flex";
  document.getElementById("chkSavedEmail").textContent = chkEmail;
  document.getElementById("step2Locked").style.display = "none";
  document.getElementById("step2Options").style.display = "block";
  document.getElementById("chkPayBtn").disabled = false;
  document.getElementById("chkPayHint").textContent = `With ${chkMethod}`;
}

function editCheckoutEmail() {
  document.getElementById("step1Circle").classList.remove("done");
  document.getElementById("step1Circle").textContent = "1";
  document.getElementById("step1InputWrap").style.display = "block";
  document.getElementById("step1DoneWrap").style.display = "none";
  document.getElementById("step2Locked").style.display = "block";
  document.getElementById("step2Options").style.display = "none";
  document.getElementById("chkPayBtn").disabled = true;
}

function selectPayMethod(btn, name) {
  document.querySelectorAll(".method-tile, .ex-tile").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  chkMethod = name;
  document.getElementById("step2Subtitle").textContent = `Paying with ${name}`;
  document.getElementById("chkPayHint").textContent = `With ${name}`;
}

function startPaymentCreation() {
  const btn = document.getElementById("chkPayBtn");
  btn.disabled = true;
  btn.textContent = "⏳ Creating your payment...";
  setTimeout(() => {
    openAwaitingPayment();
    btn.disabled = false;
  }, 1100);
}

function openAwaitingPayment() {
  const subtotal = cart.reduce((s, i) => s + i.amount, 0);
  const fee = +(subtotal * 0.01).toFixed(2);
  const total = (subtotal + fee).toFixed(2);
  chkOrderId = "ES/ORDER-" + Math.random().toString(36).substring(2, 10).toUpperCase();

  document.getElementById("checkoutView").style.display = "none";
  document.getElementById("awaitingView").style.display = "block";
  window.scrollTo(0, 0);

  document.getElementById("awOrderMeta").textContent = `Order #${chkOrderId} • ${new Date().toLocaleString()}`;
  document.getElementById("awOrderId").textContent = chkOrderId;
  document.getElementById("awMethod").textContent = chkMethod;
  document.getElementById("awSubtotal").textContent = `$${subtotal.toFixed(2)}`;
  document.getElementById("awFee").textContent = `$${fee.toFixed(2)}`;
  document.getElementById("awTotal").textContent = `$${total}`;
  document.getElementById("coinModalAmount").textContent = `${total} USD`;
  document.getElementById("selectedWalletArea").style.display = "none";

  document.getElementById("awItemsList").innerHTML = cart.map(item => `
    <div style="display:flex;justify-content:space-between;align-items:center;padding:12px 0;border-bottom:1px solid #2c2c2c;">
      <div>
        <div style="font-weight:700;">${item.name}</div>
        <div style="font-size:0.82rem;color:#9ca3af;">Code will be sent to ${chkEmail}</div>
      </div>
      <span style="color:#facc15;font-size:0.85rem;font-weight:700;">Waiting for payment</span>
    </div>
  `).join("");

  document.getElementById("coinSelectModal").classList.add("open");
}

function openCoinSelector() {
  document.getElementById("coinSelectModal").classList.add("open");
}

function closeCoinSelector() {
  document.getElementById("coinSelectModal").classList.remove("open");
}

function chooseCoin(symbol, label) {
  const addr = WALLETS[symbol];
  document.getElementById("selectedCoinTitle").textContent = `Send ${document.getElementById("coinModalAmount").textContent} in ${label}`;
  document.getElementById("selectedWalletAddr").textContent = addr;
  document.getElementById("selectedWalletArea").style.display = "block";
}

function copyWalletAddr() {
  const addr = document.getElementById("selectedWalletAddr").textContent;
  navigator.clipboard.writeText(addr);
  alert("Wallet address copied! Once sent, your code will be delivered to " + chkEmail);
}
