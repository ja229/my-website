const products = new Array(
  { id: 1, name: "Digital Prepaid Visa", range: "$5 – $1000", amounts: new Array(10, 25, 50, 100, 250, 500), bg: "#1d4ed8", color: "#ffffff", logo: "VISA", cat: "payment", tag: "all" },
  { id: 2, name: "DoorDash", range: "$5 – $200", amounts: new Array(10, 25, 50, 100, 150, 200), bg: "#ef4444", color: "#ffffff", logo: "DOORDASH", cat: "all", tag: "all" },
  { id: 3, name: "Instacart", range: "$25 – $250", amounts: new Array(25, 50, 75, 100, 150, 250), bg: "#f8fafc", color: "#15803d", logo: "🥕 instacart", cat: "all", tag: "recent" },
  { id: 4, name: "Starbucks", range: "$5 – $500", amounts: new Array(10, 25, 50, 100, 200, 500), bg: "#f8fafc", color: "#006241", logo: "★ STARBUCKS", cat: "all", tag: "all" },
  { id: 5, name: "Steam Wallet", range: "$5 – $100", amounts: new Array(5, 10, 20, 25, 50, 100), bg: "#171a21", color: "#66c0f4", logo: "STEAM", cat: "gaming", tag: "gaming" },
  { id: 6, name: "PlayStation Store", range: "$10 – $100", amounts: new Array(10, 20, 25, 50, 75, 100), bg: "#00439c", color: "#ffffff", logo: "PSN", cat: "gaming", tag: "gaming" },
  { id: 7, name: "Xbox Gift Card", range: "$10 – $100", amounts: new Array(10, 15, 25, 50, 75, 100), bg: "#107c10", color: "#ffffff", logo: "XBOX", cat: "gaming", tag: "gaming" },
  { id: 8, name: "Global Travel eSIM", range: "$10 – $50", amounts: new Array(10, 15, 20, 30, 40, 50), bg: "#0f766e", color: "#ffffff", logo: "🌍 eSIM", cat: "esims", tag: "recent" },
  { id: 9, name: "AT&T Prepaid Refill", range: "$15 – $100", amounts: new Array(15, 25, 35, 50, 75, 100), bg: "#0284c7", color: "#ffffff", logo: "AT&T Refill", cat: "refills", tag: "recent" }
);

let activeFilter = "all";
let selectedProduct = null;
let selectedAmount = 25;
let cart = new Array();

function renderProducts() {
  const query = document.getElementById("searchInput").value.toLowerCase();
  const grid = document.getElementById("productsGrid");
  const filtered = products.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(query);
    if (activeFilter === "all") return matchesSearch;
    return matchesSearch && (p.cat === activeFilter || p.tag === activeFilter);
  });

  grid.innerHTML = filtered.map(p => `
    <div class="product-card" onclick="openProduct(${p.id})">
      <div class="card-banner" style="background:${p.bg};color:${p.color};">${p.logo}</div>
      <div class="product-title">${p.name}</div>
      <div class="product-price">${p.range}</div>
    </div>
  `).join("");
}

function setSidebar(btn, filter) {
  document.querySelectorAll(".sidebar button").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  activeFilter = filter;
  document.getElementById("sectionTitle").textContent =
    filter === "all" ? "Check out the most popular shops!" : btn.textContent;
  renderProducts();
}

function setTopNav(btn, filter) {
  document.querySelectorAll(".sub-nav button").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  activeFilter = filter;
  document.getElementById("sectionTitle").textContent =
    filter === "all" ? "Check out the most popular shops!" : btn.textContent;
  renderProducts();
}

function resetFilters() {
  activeFilter = "all";
  document.getElementById("searchInput").value = "";
  renderProducts();
}

function openProduct(id) {
  selectedProduct = products.find(p => p.id === id);
  selectedAmount = selectedProduct.amounts.at(1);
  document.getElementById("modalTitle").textContent = selectedProduct.name;
  renderAmounts();
  document.getElementById("productModal").classList.add("open");
}

function renderAmounts() {
  document.getElementById("amountsGrid").innerHTML = selectedProduct.amounts.map(amt => `
    <button class="amt-btn ${amt === selectedAmount ? "selected" : ""}" onclick="selectAmount(${amt})">$${amt}</button>
  `).join("");
}

function selectAmount(amt) {
  selectedAmount = amt;
  renderAmounts();
}

function closeModal() {
  document.getElementById("productModal").classList.remove("open");
}

function addToCart() {
  cart.push({ name: selectedProduct.name, amount: selectedAmount });
  document.getElementById("cartCount").textContent = cart.length;
  closeModal();
  openCart();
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
          <div style="font-size:0.85rem;color:#9ca3af;">$${item.amount} Digital Code</div>
        </div>
        <button class="remove-item" onclick="removeFromCart(${idx})">Remove</button>
      </div>
    `).join("");
  }
  const total = cart.reduce((sum, item) => sum + item.amount, 0);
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
  if (cart.length === 0) return alert("Add a gift card to your cart first!");
  alert("Order ready! Connect Stripe, PayPal, or your payment link here to accept real payments.");
}

renderProducts();
