/* =========================================================
   Sri Satya Durga Rice Stores & Generals — App Logic
   ========================================================= */

const SHOP_NAME = "Sri Satya Durga Rice Stores & Generals";
const SHOP_WHATSAPP = "917995183175";

/* ---------- DATA ---------- */
const CATEGORIES = [
  { id:"rice",      name:"Rice & Grains",       te:"బియ్యం & ధాన్యాలు", image:"assests/images/rice.jpg" },
  { id:"pulses",    name:"Pulses",              te:"పప్పులు",            image:"assests/images/pulses.jpg" },
  { id:"oils",      name:"Cooking Oils",        te:"వంట నూనెలు",         image:"assests/images/cookingoil.jpg" },
  { id:"masalas",   name:"Masalas & Spices",    te:"మసాలాలు & సుగంధ ద్రవ్యాలు", image:"assests/images/masalas&spices.jpg" },
  { id:"snacks",    name:"Snacks & Biscuits",   te:"స్నాక్స్ & బిస్కట్లు",   image:"assests/images/snacks.jpg" },
  { id:"beverages", name:"Beverages",           te:"పానీయాలు",            image:"assests/images/beverages.jpg" },
  { id:"dairy",     name:"Dairy Products",      te:"పాల ఉత్పత్తులు",      image:"assests/images/diaryproducts.jpg" },
  { id:"sugar",     name:"Sugar & Sweeteners",  te:"చక్కెర & తీపి పదార్థాలు", image:"assests/images/sugars.jpg" },
  { id:"household", name:"Household Essentials",te:"గృహోపకరణాలు",         image:"assests/images/householdessentials.jpg" },
  { id:"personal",  name:"Personal Care",       te:"వ్యక్తిగత సంరక్షణ",   image:"assests/images/personalcare.jpg" },
];

const PRODUCTS = [
  // Rice
  { id:"r1", cat:"rice", name:"Sona Masoori Rice", te:"సోనా మసూరి బియ్యం", price:65, unit:"kg", stock:true, image:"assests/images/sonamasuri.jpg", best:true },
  { id:"r2", cat:"rice", name:"BPT Rice",          te:"బీపీటీ బియ్యం",   price:60, unit:"kg", stock:true, image:"assests/images/bptric.jpg" },
  { id:"r3", cat:"rice", name:"HMT Rice",          te:"హెచ్ఎంటీ బియ్యం", price:58, unit:"kg", stock:true, image:"assests/images/hmtrice.jpg" },
  { id:"r4", cat:"rice", name:"Basmati Rice",      te:"బాస్మతి బియ్యం",  price:120, unit:"kg", stock:true, image:"assests/images/basmatirice.jpg", best:true },
  { id:"r5", cat:"rice", name:"Brown Rice",        te:"గోధుమ బియ్యం",    price:90, unit:"kg", stock:true, image:"assests/images/brownrice.jpg" },

  // Oils
  { id:"o1", cat:"oils", name:"Sunflower Oil",  te:"పొద్దుతిరుగుడు నూనె", price:180, unit:"L", stock:true, image:"assests/images/sunfloweroil.jpg", best:true },
  { id:"o2", cat:"oils", name:"Groundnut Oil",  te:"వేరుశెనగ నూనె",      price:220, unit:"L", stock:true, image:"assests/images/groundnutoil.jpg" },
  { id:"o3", cat:"oils", name:"Rice Bran Oil",  te:"రైస్ బ్రాన్ నూనె",    price:190, unit:"L", stock:true, image:"assests/images/ricebranoil.jpg" },
  { id:"o4", cat:"oils", name:"Palm Oil",       te:"పామాయిల్",          price:140, unit:"L", stock:true, image:"assests/images/palmoil.jpg", best:true },

  // Pulses
  { id:"p1", cat:"pulses", name:"Toor Dal",  te:"కందిపప్పు", price:130, unit:"kg", stock:true, image:"assests/images/toordal.jpg", best:true },
  { id:"p2", cat:"pulses", name:"Moong Dal", te:"పెసరపప్పు", price:140, unit:"kg", stock:true, image:"assests/images/moongdal.jpg" },
  { id:"p3", cat:"pulses", name:"Chana Dal", te:"శనగపప్పు",  price:110, unit:"kg", stock:true, image:"assests/images/chanadal.jpg" },
  { id:"p4", cat:"pulses", name:"Urad Dal",  te:"మినపపప్పు", price:150, unit:"kg", stock:true, image:"assests/images/uraddal.jpg", best:true },

  // Masalas
  { id:"m1", cat:"masalas", name:"Turmeric Powder", te:"పసుపు పొడి",   price:280, unit:"kg", stock:true, image:"assests/images/turmeric.jpg", best:true },
  { id:"m2", cat:"masalas", name:"Red Chilli Powder", te:"మిరపకాయ పొడి", price:320, unit:"kg", stock:true, image:"assests/images/chillipowder.jpg" },
  { id:"m3", cat:"masalas", name:"Coriander Powder", te:"ధనియాల పొడి", price:240, unit:"kg", stock:true, image:"assests/images/corianderpowder.jpg" },
  { id:"m4", cat:"masalas", name:"Garam Masala",     te:"గరం మసాలా",  price:380, unit:"kg", stock:false, image:"assests/images/garammasala.jpg" },

  // Snacks
  { id:"s1", cat:"snacks", name:"Marie Biscuits",  te:"మేరీ బిస్కట్లు", price:30, unit:"pkt", stock:true, image:"assests/images/marie.jpg" },
  { id:"s2", cat:"snacks", name:"Murukulu",        te:"మురుకులు",      price:120, unit:"kg", stock:true, image:"assests/images/murukulu.jpg", best:true },
  { id:"s3", cat:"snacks", name:"Mixture",         te:"మిక్చర్",        price:160, unit:"kg", stock:true, image:"assests/images/mixture.jpg" },
  { id:"s4", cat:"snacks", name:"Oreo Biscuits",      te:"ఓరియో బిస్కట్లు",      price:40, unit:"pkt", stock:true, image:"assests/images/oreo.jpg", best:true },

{ id:"s5", cat:"snacks", name:"Good Day Biscuits",  te:"గుడ్ డే బిస్కట్లు",    price:35, unit:"pkt", stock:true, image:"assests/images/goodday.jpg" },

{ id:"s6", cat:"snacks", name:"Parle-G Biscuits",   te:"పార్లే-జి బిస్కట్లు",  price:10, unit:"pkt", stock:true, image:"assests/images/parleg.jpg" },

{ id:"s7", cat:"snacks", name:"Hide & Seek",        te:"హైడ్ అండ్ సీక్",       price:40, unit:"pkt", stock:true, image:"assests/images/hidenseek.jpg" },

{ id:"s8", cat:"snacks", name:"50-50 Biscuits",     te:"50-50 బిస్కట్లు",      price:30, unit:"pkt", stock:true, image:"assests/images/5050.jpg" },

{ id:"s9", cat:"snacks", name:"Little Hearts",      te:"లిటిల్ హార్ట్స్",      price:25, unit:"pkt", stock:true, image:"assests/images/littlehearts.jpg" },

{ id:"s10", cat:"snacks", name:"Aloo Bhujia",       te:"ఆలూ భుజియా",          price:120, unit:"kg", stock:true, image:"assests/images/aloobhujia.jpg" },

{ id:"s11", cat:"snacks", name:"Banana Chips",      te:"అరటి చిప్స్",          price:180, unit:"kg", stock:true, image:"assests/images/bananachips.jpg" },

{ id:"s12", cat:"snacks", name:"Potato Chips",      te:"బంగాళాదుంప చిప్స్",    price:150, unit:"kg", stock:true, image:"assests/images/potatochips.jpg" },
  // Beverages
  { id:"b1", cat:"beverages", name:"Tea Powder",   te:"టీ పొడి",   price:450, unit:"kg", stock:true, image:"assests/images/tea.jpg", best:true },
  { id:"b2", cat:"beverages", name:"Coffee Powder",te:"కాఫీ పొడి", price:200, unit:"kg", stock:true, image:"assests/images/coffeepowder.jpg", best:true },
  { id:"b3", cat:"beverages", name:"Horlicks",     te:"హార్లిక్స్", price:10, unit:"pkt", stock:true, image:"assests/images/horlicks.jpg" },

  // Dairy
  { id:"d1", cat:"dairy", name:"Cow Ghee",   te:"ఆవు నెయ్యి", price:650, unit:"L",   stock:true, image:"assests/images/cowghee.jpg", best:true },
  { id:"d2", cat:"dairy", name:"Butter",     te:"వెన్న",      price:520, unit:"kg", stock:true, image:"assests/images/butter.jpg" },
  { id:"d3", cat:"dairy", name:"Paneer",     te:"పనీర్",      price:380, unit:"kg", stock:true, image:"assests/images/paneer.jpg" },

  // Sugar
  { id:"sg1", cat:"sugar", name:"Sugar",       te:"చక్కెర",   price:48, unit:"kg", stock:true, image:"assests/images/sugar.jpg" },
  { id:"sg2", cat:"sugar", name:"Jaggery",     te:"బెల్లం",   price:80, unit:"kg", stock:true, image:"assests/images/jaggery.jpg" },

  // Household
  { id:"h1", cat:"household", name:"Detergent Powder", te:"డిటర్జెంట్ పౌడర్", price:180, unit:"kg", stock:true, image:"assests/images/surf.jpg" },
  { id:"h2", cat:"household", name:"Dish Wash Bar",    te:"డిష్ వాష్ బార్",   price:30,  unit:"pc", stock:true, image:"assests/images/vim.jpg" },
  { id:"h3", cat:"household", name:"Phenyl",           te:"ఫినైల్",          price:90,  unit:"L",  stock:true, image:"assests/images/phenyl.jpg" },

  // Personal
  { id:"pc1", cat:"personal", name:"Bath Soap",     te:"స్నాన సబ్బు",  price:45,  unit:"pc",  stock:true, image:"assests/images/bodysoap.jpg" },
  { id:"pc2", cat:"personal", name:"Shampoo",       te:"షాంపూ",       price:180, unit:"btl", stock:true, image:"assests/images/meera.jpg" },
  { id:"pc3", cat:"personal", name:"Toothpaste",    te:"టూత్‌పేస్ట్", price:95,  unit:"pc",  stock:true, image:"assests/images/paste.jpg" },
];

/* ---------- STATE ---------- */
let cart = JSON.parse(localStorage.getItem("ssd_cart") || "[]");

const saveCart = () => localStorage.setItem("ssd_cart", JSON.stringify(cart));
const findProduct = id => PRODUCTS.find(p => p.id === id);
const countProductsByCat = id => PRODUCTS.filter(p => p.cat === id).length;
const formatPrice = n => "₹" + n.toLocaleString("en-IN");

/* ---------- RENDER: Categories ---------- */
function renderCategories(){
  const grid = document.getElementById("categoryGrid");
  grid.innerHTML = CATEGORIES.map(c => `
    <div class="category-card reveal" data-cat="${c.id}">
      <div class="img-wrap"><img src="${c.image}" alt="${c.name}" loading="lazy"/></div>
      <div class="body">
        <h3>${c.name}</h3>
        <span class="te">${c.te}</span>
        <span class="count">${countProductsByCat(c.id)} Products</span>
      </div>
    </div>`).join("");
  grid.querySelectorAll(".category-card").forEach(el =>
    el.addEventListener("click", () => openCategoryDrawer(el.dataset.cat))
  );
}

/* ---------- RENDER: Product card ---------- */
function productCardHTML(p){
  const inCart = cart.find(i => i.id === p.id);
  const qty = inCart ? inCart.qty : 1;
  return `
    <div class="product-card reveal" data-id="${p.id}">
      <div class="p-img">
        <img src="${p.image}" alt="${p.name}" loading="lazy"/>
        <span class="badge ${p.stock ? "" : "out"}">${p.stock ? "In Stock" : "Out of Stock"}</span>
      </div>
      <div class="p-body">
        <h4>${p.name}</h4>
        <span class="p-te">${p.te}</span>
        <div class="p-price">${formatPrice(p.price)}<span style="font-size:.75rem;color:var(--muted);font-weight:400">/${p.unit}</span></div>
        <div class="p-actions">
          <div class="qty" data-id="${p.id}">
            <button data-act="dec" aria-label="Decrease">−</button>
            <span>${qty}</span>
            <button data-act="inc" aria-label="Increase">+</button>
          </div>
          <button class="add-btn" data-add="${p.id}" ${p.stock ? "" : "disabled"}>
            ${p.stock ? "Add to Cart" : "Unavailable"}
          </button>
        </div>
      </div>
    </div>`;
}

function bindProductCardEvents(scope){
  scope.querySelectorAll(".qty").forEach(q => {
    const span = q.querySelector("span");
    q.querySelectorAll("button").forEach(btn => {
      btn.addEventListener("click", () => {
        let v = parseInt(span.textContent, 10) || 1;
        v = btn.dataset.act === "inc" ? v + 1 : Math.max(1, v - 1);
        span.textContent = v;
      });
    });
  });
  scope.querySelectorAll("[data-add]").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.add;
      const card = btn.closest(".product-card");
      const qty = parseInt(card.querySelector(".qty span").textContent, 10) || 1;
      addToCart(id, qty);
    });
  });
}

/* ---------- RENDER: Best Sellers ---------- */
function renderBestSellers(){
  const grid = document.getElementById("bestSellersGrid");
  const best = PRODUCTS.filter(p => p.best);
  grid.innerHTML = best.map(productCardHTML).join("");
  bindProductCardEvents(grid);
}

/* ---------- CATEGORY DRAWER ---------- */
function openCategoryDrawer(catId){
  const cat = CATEGORIES.find(c => c.id === catId);
  const products = PRODUCTS.filter(p => p.cat === catId);
  document.getElementById("drawerCatName").textContent = cat.name;
  document.getElementById("drawerCatNameTe").textContent = cat.te;
  const wrap = document.getElementById("drawerProducts");
  wrap.innerHTML = products.map(productCardHTML).join("");
  bindProductCardEvents(wrap);wrap.querySelectorAll(".reveal").forEach(el => el.classList.add("in"));

  toggleDrawer("categoryDrawer", "categoryOverlay", true);
}

/* ---------- DRAWER UTILS ---------- */
function toggleDrawer(drawerId, overlayId, open){
  const d = document.getElementById(drawerId);
  const o = document.getElementById(overlayId);
  d.classList.toggle("open", open);
  o.classList.toggle("open", open);
  d.setAttribute("aria-hidden", String(!open));
  document.body.style.overflow = open ? "hidden" : "";
}

/* ---------- CART ---------- */
function addToCart(id, qty=1){
  const p = findProduct(id);
  if(!p || !p.stock) return;
  const ex = cart.find(i => i.id === id);
  if(ex) ex.qty += qty; else cart.push({ id, qty });
  saveCart(); updateCartUI();
  showToast(`${p.name} added to cart`);
}
function changeQty(id, delta){
  const ex = cart.find(i => i.id === id);
  if(!ex) return;
  ex.qty += delta;
  if(ex.qty <= 0) cart = cart.filter(i => i.id !== id);
  saveCart(); updateCartUI();
}
function removeFromCart(id){
  cart = cart.filter(i => i.id !== id);
  saveCart(); updateCartUI();
}
function cartTotal(){
  return cart.reduce((sum,i) => {
    const p = findProduct(i.id);
    return sum + (p ? p.price * i.qty : 0);
  }, 0);
}
function cartCount(){
  return cart.reduce((s,i) => s + i.qty, 0);
}

function updateCartUI(){
  document.getElementById("cartBadge").textContent = cartCount();
  const body = document.getElementById("cartBody");
  const foot = document.getElementById("cartFoot");
  if(cart.length === 0){
    body.innerHTML = `
      <div class="empty-cart">
        <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4">
          <path d="M3 4h2l2.4 12.2a2 2 0 0 0 2 1.6h8.2a2 2 0 0 0 2-1.5L21 8H6"/>
          <circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/>
        </svg>
        <h4>Your cart is empty</h4>
        <p class="small">Browse categories and add fresh groceries.</p>
      </div>`;
    foot.innerHTML = "";
    return;
  }
  body.innerHTML = cart.map(i => {
    const p = findProduct(i.id); if(!p) return "";
    return `
      <div class="cart-item">
        <img src="${p.image}" alt="${p.name}"/>
        <div>
          <div class="name">${p.name}</div>
          <div class="te">${p.te}</div>
          <div class="row">
            <div class="qty">
              <button data-cart-dec="${p.id}">−</button>
              <span>${i.qty}</span>
              <button data-cart-inc="${p.id}">+</button>
            </div>
            <span class="price">${formatPrice(p.price * i.qty)}</span>
          </div>
          <button class="remove" data-cart-rm="${p.id}">Remove</button>
        </div>
      </div>`;
  }).join("");

  foot.innerHTML = `
    <div class="cart-total"><span>Total</span><strong>${formatPrice(cartTotal())}</strong></div>
    <button class="btn btn-primary btn-block" id="orderWhatsapp">
      <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M20.5 3.5A11.9 11.9 0 0 0 12 0C5.4 0 0 5.4 0 12c0 2.1.6 4.2 1.6 6L0 24l6.2-1.6A12 12 0 0 0 12 24c6.6 0 12-5.4 12-12 0-3.2-1.2-6.2-3.5-8.5z"/></svg>
      Order via WhatsApp
    </button>
    <button class="btn btn-ghost btn-block" id="clearCart" style="margin-top:10px">Clear Cart</button>
  `;

  body.querySelectorAll("[data-cart-inc]").forEach(b => b.addEventListener("click", () => changeQty(b.dataset.cartInc, 1)));
  body.querySelectorAll("[data-cart-dec]").forEach(b => b.addEventListener("click", () => changeQty(b.dataset.cartDec, -1)));
  body.querySelectorAll("[data-cart-rm]").forEach(b => b.addEventListener("click", () => removeFromCart(b.dataset.cartRm)));
  document.getElementById("orderWhatsapp").addEventListener("click", orderViaWhatsApp);
  document.getElementById("clearCart").addEventListener("click", () => { cart = []; saveCart(); updateCartUI(); });
}

/* ---------- WHATSAPP ORDER ---------- */
function orderViaWhatsApp(){
  if(cart.length === 0) return;
  let lines = [];
  lines.push(`Hello ${SHOP_NAME},`);
  lines.push("");
  lines.push("I would like to place an order.");
  lines.push("");
  lines.push("Products:");
  lines.push("");
  cart.forEach((i, idx) => {
    const p = findProduct(i.id);
    if(!p) return;
    lines.push(`${idx+1}. ${p.name}`);
    lines.push(`   Quantity: ${i.qty} ${p.unit}`);
    lines.push(`   Price: ₹${p.price}/${p.unit}`);
    lines.push(`   Subtotal: ₹${p.price * i.qty}`);
    lines.push("");
  });
  lines.push("------------------------");
  lines.push(`Total Amount: ₹${cartTotal()}`);
  lines.push("------------------------");
  lines.push("");
  lines.push("Customer Name:");
  lines.push("Customer Phone:");
  lines.push("Delivery Address:");
  lines.push("");
  lines.push("Please confirm availability and delivery.");

  const msg = encodeURIComponent(lines.join("\n"));
  window.open(`https://wa.me/${SHOP_WHATSAPP}?text=${msg}`, "_blank");
}

/* ---------- SEARCH ---------- */
function renderSearch(query){
  const box = document.querySelector(".search-box");
  const out = document.getElementById("searchResults");
  box.classList.toggle("has-text", query.length > 0);
  if(!query){ out.classList.remove("open"); out.innerHTML=""; return; }
  const q = query.toLowerCase().trim();
  const matches = PRODUCTS.filter(p =>
    p.name.toLowerCase().includes(q) ||
    p.te.includes(query) ||
    (CATEGORIES.find(c => c.id===p.cat)?.name.toLowerCase().includes(q)) ||
    (CATEGORIES.find(c => c.id===p.cat)?.te.includes(query))
  ).slice(0, 8);
  if(matches.length === 0){
    out.innerHTML = `<div class="search-empty">No products found for "<strong>${query}</strong>"</div>`;
  } else {
    out.innerHTML = matches.map(p => `
      <div class="search-result" data-add="${p.id}">
        <img src="${p.image}" alt="${p.name}"/>
        <div class="meta"><strong>${p.name}</strong><span>${p.te}</span></div>
        <span class="price">${formatPrice(p.price)}</span>
      </div>`).join("");
    out.querySelectorAll(".search-result").forEach(r =>
      r.addEventListener("click", () => { addToCart(r.dataset.add); })
    );
  }
  out.classList.add("open");
}

/* ---------- TOAST ---------- */
let toastTimer;
function showToast(msg){
  const t = document.getElementById("toast");
  t.textContent = msg; t.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove("show"), 2200);
}

/* ---------- SCROLL REVEAL ---------- */
function setupReveal(){
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => { if(e.isIntersecting){ e.target.classList.add("in"); io.unobserve(e.target); }});
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach(el => io.observe(el));
}

/* ---------- INIT ---------- */
document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("year").textContent = new Date().getFullYear();
  renderCategories();
  renderBestSellers();
  updateCartUI();
  setupReveal();

  // Cart drawer
  document.getElementById("openCart").addEventListener("click", () => toggleDrawer("cartDrawer","cartOverlay",true));
  document.getElementById("closeCart").addEventListener("click", () => toggleDrawer("cartDrawer","cartOverlay",false));
  document.getElementById("cartOverlay").addEventListener("click", () => toggleDrawer("cartDrawer","cartOverlay",false));

  // Category drawer
  document.getElementById("closeDrawer").addEventListener("click", () => toggleDrawer("categoryDrawer","categoryOverlay",false));
  document.getElementById("categoryOverlay").addEventListener("click", () => toggleDrawer("categoryDrawer","categoryOverlay",false));

  // Search
  const si = document.getElementById("searchInput");
  si.addEventListener("input", e => renderSearch(e.target.value));
  document.getElementById("clearSearch").addEventListener("click", () => { si.value=""; renderSearch(""); si.focus(); });
  document.addEventListener("click", e => {
    if(!e.target.closest(".search-section")) document.getElementById("searchResults").classList.remove("open");
  });

  // Mobile menu
  const menu = document.getElementById("navMobile");
  document.getElementById("menuToggle").addEventListener("click", () => menu.classList.toggle("open"));
  menu.querySelectorAll("a").forEach(a => a.addEventListener("click", () => menu.classList.remove("open")));
});