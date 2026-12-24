const products = new Array(
  {
    id: 1,
    name: "EA FC27 FC Points",
    sub: "PC International",
    range: "$9.99 - $149.99",
    rating: "",
    amounts: new Array(9.99, 19.99, 49.99, 99.99, 149.99),
    bg: "#575757",
    html: `<div style="text-align:center;color:#fff;font-family:sans-serif;line-height:1;">
      <div style="display:flex;align-items:center;justify-content:center;gap:6px;">
        <span style="background:#fff;color:#575757;border-radius:50%;width:28px;height:28px;display:inline-flex;align-items:center;justify-content:center;font-size:0.65rem;font-weight:900;">EA</span>
        <span style="font-size:1.75rem;font-weight:900;font-style:italic;letter-spacing:-1px;">FC27</span>
        <span style="font-size:1.05rem;font-weight:800;font-style:italic;">PC</span>
      </div>
      <div style="font-size:0.95rem;font-weight:900;font-style:italic;letter-spacing:1px;margin-top:3px;">FC POINTS</div>
    </div>`,
    cat: "gaming",
    tag: "recent"
  },
  {
    id: 2,
    name: "PUBG Mobile",
    sub: "UC International",
    range: "PUBG 10 UC - PUBG 40500 UC",
    rating: "4.8 ★",
    amounts: new Array(0.99, 4.99, 9.99, 24.99, 49.99, 99.99),
    bg: "#09090b",
    html: `<div style="border:3px solid #eab308;padding:6px 14px;border-radius:4px;text-align:center;color:#eab308;line-height:1;">
      <div style="font-size:1.55rem;font-weight:900;letter-spacing:2px;">PUBG</div>
      <div style="font-size:0.62rem;font-weight:800;letter-spacing:3px;margin-top:2px;border-top:1px solid #eab308;padding-top:2px;">MOBILE</div>
    </div>`,
    cat: "gaming",
    tag: "all"
  },
  {
    id: 3,
    name: "Roblox USD",
    sub: "",
    range: "$10 - $500",
    rating: "5 ★",
    amounts: new Array(10, 25, 50, 100, 250, 500),
    bg: "linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #090d16 100%)",
    html: `<div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;position:relative;overflow:hidden;border-radius:12px;">
      <div style="position:absolute;width:82px;height:82px;background:linear-gradient(145deg,#e2e8f0,#94a3b8);transform:rotate(14deg);border-radius:10px;opacity:0.92;box-shadow:0 8px 20px rgba(0,0,0,0.5);"></div>
      <span style="position:relative;z-index:2;color:#ffffff;font-size:1.55rem;font-weight:900;letter-spacing:2px;text-shadow:0 2px 10px rgba(0,0,0,0.85);">ROBLOX</span>
    </div>`,
    cat: "gaming",
    tag: "all"
  },
  {
    id: 4,
    name: "Steam USD",
    sub: "",
    range: "$20 - $50",
    rating: "5 ★",
    amounts: new Array(20, 30, 50),
    bg: "#121316",
    html: `<div style="display:flex;align-items:center;gap:10px;color:#ffffff;">
      <span style="background:#ffffff;color:#121316;width:34px;height:34px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;font-weight:900;font-size:1.1rem;">⚙</span>
      <span style="font-size:1.35rem;font-weight:800;letter-spacing:2.5px;">STEAM</span>
    </div>`,
    cat: "gaming",
    tag: "all"
  },
  {
    id: 5,
    name: "G2A Digital Marketplace",
    sub: "",
    range: "$10 - $100",
    rating: "4.9 ★",
    amounts: new Array(10, 20, 25, 50, 100),
    bg: "#09090b",
    html: `<div style="text-align:center;">
      <div style="font-size:1.65rem;font-weight:900;letter-spacing:-1px;">
        <span style="color:#f97316;">G</span><span style="color:#ffffff;">2</span><span style="color:#38bdf8;">A</span>
        <span style="font-size:0.65rem;color:#e5e7eb;display:inline-block;text-align:left;line-height:1.05;margin-left:4px;letter-spacing:0;">DISCOUNT<br>CARD</span>
      </div>
      <div style="background:#1f2937;color:#d1d5db;font-size:0.68rem;padding:4px 10px;border-radius:6px;margin-top:8px;display:inline-block;">🎮 Steam • Epic • PSN +more</div>
    </div>`,
    cat: "gaming",
    tag: "all"
  },
  {
    id: 6,
    name: "Minecraft Java International",
    sub: "",
    range: "$29.99",
    rating: "5 ★",
    amounts: new Array(29.99),
    bg: "linear-gradient(180deg, #38bdf8 0%, #7dd3fc 58%, #4ade80 58%, #16a34a 70%, #78350f 70%, #451a03 100%)",
    html: `<div style="text-align:center;width:100%;">
      <div style="display:inline-block;background:#262626;color:#f8fafc;padding:7px 14px;border-radius:6px;border-bottom:4px solid #0a0a0a;font-weight:900;font-size:1.25rem;letter-spacing:2px;box-shadow:0 8px 18px rgba(0,0,0,0.45);">
        MINECRAFT
      </div>
      <div style="font-size:0.7rem;font-weight:800;color:#fef08a;text-shadow:0 1px 4px #000;margin-top:8px;letter-spacing:1px;">JAVA EDITION</div>
    </div>`,
    cat: "gaming",
    tag: "recent"
  },
  {
    id: 7,
    name: "Grand Theft Auto VI Xbox Series X|S International",
    sub: "",
    range: "Standard - Ultimate",
    rating: "",
    amounts: new Array(69.99, 89.99, 109.99),
    bg: "#1e0b36",
    html: `<div style="width:100%;height:100%;position:relative;overflow:hidden;border-radius:12px;">
      <img src="gta6.jpg" alt="GTA VI" style="width:100%;height:100%;object-fit:cover;display:block;" />
      <span style="position:absolute;top:10px;left:10px;background:#064e3b;color:#ecfdf5;font-size:0.72rem;font-weight:700;padding:4px 10px;border-radius:999px;box-shadow:0 4px 10px rgba(0,0,0,0.45);">Featured</span>
    </div>`,
    cat: "gaming",
    tag: "recent"
  }
);

let activeFilter = "all";
let selectedProduct = null;
let selectedAmount = 25;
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
    <div class="product-card" onclick="openProduct(${p.id})">
      <div class="card-banner" style="background:${p.bg};padding:${p.id === 3 || p.id === 7 ? "0" : "16px"};overflow:hidden;">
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
  selectedAmount = selectedProduct.amounts.at(0);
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
