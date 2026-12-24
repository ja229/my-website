let activeFilter = "all";
let currentProduct = null;
let selectedOptionIndex = 0;
let pdpQuantity = 1;
let showAllOptions = false;
let cart = new Array();

function renderProducts() {
  const query = document.getElementById("searchInput").value.toLowerCase();
  const grid = document.getElementById("productsGrid");
  const filtered = products.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(query) || (p.sub && p.sub.toLowerCase().includes(query));
    if (activeFilter === "all") return matchesSearch;
    return matchesSearch && (p.cat === activeFilter || p.tag === activeFilter);
  });

  grid.innerHTML = filtered.map(p => `
    <div class="product-card" onclick="openProductPage(${p.id})">
      <div class="card-banner" style="background:${p.bg};padding:${p.id === 3 || p.id === 6 || p.id === 7 || p.id === 8 || p.id === 9 || p.id === 8 || p.id === 9 ? "0" : "16px"};overflow:hidden;">
        ${p.html}
      </div>
      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;">
        <div class="product-title">${p.name}</div>
        ${p.rating ? `<span style="font-size:0.85rem;font-weight:700;color:#ffffff;white-space:nowrap;">${p.rating}</span>` : ""}
      </div>
      ${p.sub ? `<div style="font-size:0.88rem;font-weight:600;color:#e5e5e5;margin-bottom:2px;">${p.sub}</div>` : ""}
      <div class="product-price">${p.range}</div>
    </div>
  `).join("");
}

function handleSearch() {
  showStoreHome();
  renderProducts();
}

function showStoreHome() {
  document.getElementById("productView").style.display = "none"; document.getElementById("checkoutView").style.display = "none"; document.getElementById("awaitingView").style.display = "none"; if(document.getElementById("loginView")) document.getElementById("loginView").style.display = "none";
  document.getElementById("homeView").style.display = "block";
  window.scrollTo(0, 0);
}

function setSidebar(btn, filter) {
  document.querySelectorAll(".sidebar button").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  activeFilter = filter;
  document.getElementById("sectionTitle").textContent =
    filter === "all" ? "Check out the most popular shops!" : btn.textContent;
  renderProducts();
}

function openProductPage(id) {
  currentProduct = products.find(p => p.id === id);
  selectedOptionIndex = 0;
  pdpQuantity = 1;
  showAllOptions = false;

  document.getElementById("homeView").style.display = "none";
  document.getElementById("productView").style.display = "block";
  window.scrollTo(0, 0);

  document.getElementById("pdpTitle").textContent = currentProduct.fullTitle;
  document.getElementById("pdpSideTitle").textContent = currentProduct.fullTitle;

  const media = document.getElementById("pdpMedia");
  media.style.background = currentProduct.bg;
  media.innerHTML = currentProduct.html;

  const mini = document.getElementById("pdpMiniThumb");
  mini.style.background = currentProduct.bg;
  mini.innerHTML = currentProduct.html;

  const count = currentProduct.options.length;
  document.getElementById("pdpValCount").textContent = `${count} ${count === 1 ? "value" : "values"} in USD`;
  document.getElementById("step1Desc").textContent = `${count} fixed ${count === 1 ? "value" : "values"} in USD.`;
  document.getElementById("pdpRangeHint").textContent = currentProduct.range;

  const toggleBtn = document.getElementById("toggleValuesBtn");
  toggleBtn.style.display = count > 6 ? "inline-block" : "none";
  toggleBtn.textContent = `See all ${count} values`;

  document.getElementById("pdpTabContent").textContent = currentProduct.about;
  document.querySelectorAll(".pdp-tabs button").forEach((b, i) => b.classList.toggle("active", i === 0));

  renderPdpOptions();
  updatePdpSummary();
}

function renderPdpOptions() {
  const visible = showAllOptions ? currentProduct.options : currentProduct.options.slice(0, 6);
  document.getElementById("pdpValuesGrid").innerHTML = visible.map((opt, idx) => `
    <button class="val-card ${idx === selectedOptionIndex ? "active" : ""}" onclick="selectPdpOption(${idx})">
      <div class="v-label">${opt.label}</div>
      <div class="v-price">You pay $${opt.price.toFixed(2)}</div>
    </button>
  `).join("");
}

function toggleAllValues() {
  showAllOptions = !showAllOptions;
  const count = currentProduct.options.length;
  document.getElementById("toggleValuesBtn").textContent = showAllOptions ? "Show less" : `See all ${count} values`;
  renderPdpOptions();
}

function selectPdpOption(idx) {
  selectedOptionIndex = idx;
  renderPdpOptions();
  updatePdpSummary();
}

function changeQty(delta) {
  pdpQuantity = Math.max(1, pdpQuantity + delta);
  updatePdpSummary();
}

function updatePdpSummary() {
  const opt = currentProduct.options.at(selectedOptionIndex);
  const total = (opt.price * pdpQuantity).toFixed(2);
  document.getElementById("pdpQty").textContent = pdpQuantity;
  document.getElementById("pdpSideSelected").textContent = `${pdpQuantity} × ${opt.label}`;
  document.getElementById("pdpTotalPrice").textContent = `$${total}`;
}

function switchTab(btn, tab) {
  document.querySelectorAll(".pdp-tabs button").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  document.getElementById("pdpTabContent").textContent = currentProduct[tab];
}

function pdpAddToCart() {
  if (!isLoggedIn) return openLoginPage("cart");
  const opt = currentProduct.options.at(selectedOptionIndex);
  cart.push({
    name: `${currentProduct.name} (${opt.label}) × ${pdpQuantity}`,
    amount: opt.price * pdpQuantity
  });
  document.getElementById("cartCount").textContent = cart.length;
  openCart();
}

function pdpPayNow() {
  if (!isLoggedIn) return openLoginPage("pay");
  const opt = currentProduct.options.at(selectedOptionIndex);
  cart.push({
    name: `${currentProduct.name} (${opt.label}) × ${pdpQuantity}`,
    amount: opt.price * pdpQuantity
  });
  document.getElementById("cartCount").textContent = cart.length;
  checkout();
}

function openCart() {
  const container = document.getElementById("cartItems");
  if (cart.length === 0) {
    container.innerHTML = `<p style="color:#888;padding:14px 0;">Your cart is empty.</p>`;
  } else {
    container.innerHTML = cart.map((item, idx) => `
      <div class="cart-item">
        <div>
          <strong>${item.name}</strong>
          <div style="font-size:0.85rem;color:#9ca3af;">$${item.amount.toFixed(2)} Digital Code</div>
        </div>
        <button class="remove-item" onclick="removeFromCart(${idx})">Remove</button>
      </div>
    `).join("");
  }
  const total = cart.reduce((sum, item) => sum + item.amount, 0).toFixed(2);
  document.getElementById("cartTotal").textContent = `$${total}`;
  document.getElementById("cartModal").classList.add("open");
}

function removeFromCart(idx) {
  cart.splice(idx, 1);
  document.getElementById("cartCount").textContent = cart.length;
  openCart();
}

function closeCart() {
  document.getElementById("cartModal").classList.remove("open");
}

function checkout() {
  if (cart.length === 0) return alert("Add an item to your cart first!");
  alert("Order ready! Connect your Crypto wallet or payment gateway here to accept payments.");
}

renderProducts();
