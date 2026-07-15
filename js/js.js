const products = [
    { id: 1, name: "Rouge Nocturne", notes: "Rose, Oud, Amber", price: 425000, color: "#5c1a2e" },
    { id: 2, name: "Or Blanc", notes: "Bergamot, Iris, Musk", price: 380000, color: "#c9a66b" },
    { id: 3, name: "Nuit de Soie", notes: "Vanilla, Sandalwood, Tonka", price: 465000, color: "#201113" },
    { id: 4, name: "Fleur d'Ambre", notes: "Jasmine, Amber, Patchouli", price: 410000, color: "#a15c68" },
    { id: 5, name: "Velours Noir", notes: "Black Pepper, Leather, Vetiver", price: 495000, color: "#3a0d1a" },
    { id: 6, name: "Soleil Doré", notes: "Neroli, Orange Blossom, Cedar", price: 355000, color: "#e3d3ae" },
  ];

  let cart = [];

  function formatRupiah(num){
    return "Rp " + num.toLocaleString('id-ID');
  }

  function renderProducts(){
    const grid = document.getElementById('productGrid');
    grid.innerHTML = products.map(p => `
      <div class="card">
        <div class="card-visual" style="background:${lighten(p.color)}">
          <div class="bottle" style="background:${p.color}"></div>
          <div class="curtain">
            <div class="panel left"></div>
            <div class="panel right"></div>
          </div>
        </div>
        <div class="card-info">
          <div class="eyebrow">Eau de Parfum</div>
          <h3>${p.name}</h3>
          <div class="notes">${p.notes}</div>
          <div class="card-footer">
            <span class="price">${formatRupiah(p.price)}</span>
            <button class="add-btn" onclick="addToCart(${p.id})">+ Keranjang</button>
          </div>
        </div>
      </div>
    `).join('');
  }

  function lighten(hex){
    return `linear-gradient(160deg, ${hex}22, #ffffff)`;
  }

  function addToCart(id){
    const product = products.find(p => p.id === id);
    const existing = cart.find(item => item.id === id);
    if(existing){
      existing.qty += 1;
    } else {
      cart.push({ ...product, qty: 1 });
    }
    updateCartUI();
    showToast(`${product.name} ditambahkan ke keranjang`);
  }

  function changeQty(id, delta){
    const item = cart.find(i => i.id === id);
    if(!item) return;
    item.qty += delta;
    if(item.qty <= 0){
      cart = cart.filter(i => i.id !== id);
    }
    updateCartUI();
  }

  function removeItem(id){
    cart = cart.filter(i => i.id !== id);
    updateCartUI();
  }

  function updateCartUI(){
    const count = cart.reduce((sum, i) => sum + i.qty, 0);
    document.getElementById('cartCount').textContent = count;

    const container = document.getElementById('drawerItems');
    if(cart.length === 0){
      container.innerHTML = `<div class="empty-msg">Keranjang Anda masih kosong.</div>`;
    } else {
      container.innerHTML = cart.map(item => `
        <div class="cart-item">
          <div class="mini-bottle" style="background:${item.color}"></div>
          <div class="cart-item-info">
            <h4>${item.name}</h4>
            <div class="unit-price">${formatRupiah(item.price)} / botol</div>
            <div class="qty-control">
              <button onclick="changeQty(${item.id}, -1)">-</button>
              <span>${item.qty}</span>
              <button onclick="changeQty(${item.id}, 1)">+</button>
            </div>
            <button class="remove-link" onclick="removeItem(${item.id})">Hapus</button>
          </div>
        </div>
      `).join('');
    }

    const total = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
    document.getElementById('totalPrice').textContent = formatRupiah(total);
  }

  function openCart(){
    document.getElementById('drawer').classList.add('open');
    document.getElementById('overlay').classList.add('show');
  }
  function closeCart(){
    document.getElementById('drawer').classList.remove('open');
    document.getElementById('overlay').classList.remove('show');
  }

  function checkout(){
    if(cart.length === 0){
      showToast("Keranjang Anda masih kosong");
      return;
    }
    showToast("Terima kasih! Pesanan Anda sedang diproses.");
    cart = [];
    updateCartUI();
    setTimeout(closeCart, 900);
  }

  let toastTimer;
  function showToast(msg){
    const toast = document.getElementById('toast');
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2400);
  }

  renderProducts();
  updateCartUI();
