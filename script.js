/* =========================================================
   UMÃS CANECAS — SCRIPT.JS
   JavaScript modular, sem dependências pesadas.
   ========================================================= */

'use strict';

/* ============================================================
   1. DADOS (mock) — categorias, produtos, depoimentos, FAQ
   ============================================================ */

const CATEGORIES = [
  { id:'frases',    name:'Frases',     icon:'☕' },
  { id:'games',     name:'Games',      icon:'🎮' },
  { id:'futebol',   name:'Futebol',    icon:'⚽' },
  { id:'filmes',    name:'Filmes',     icon:'🎬' },
  { id:'casais',    name:'Casais',     icon:'❤️' },
  { id:'pets',      name:'Pets',       icon:'🐶' },
  { id:'empresas',  name:'Empresas',   icon:'👩‍💼' },
  { id:'formaturas',name:'Formaturas', icon:'🎓' },
  { id:'bebes',     name:'Bebês',      icon:'👶' },
  { id:'familia',   name:'Família',    icon:'👨‍👩‍👧' },
];

// paleta usada para gerar o ícone de caneca de cada produto (SVG inline, sem imagens externas)
const MUG_COLORS = ['#FF7A00','#111111','#2E86AB','#5B8C5A','#C94277','#8E6C88','#D9A441','#3E7C6B'];

function mugIconSVG(color, emoji){
  return `
  <svg class="mug-icon" width="86" height="86" viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="55" cy="102" rx="38" ry="7" fill="#000" opacity="0.07"/>
    <path d="M22 26 h66 v56 a20 20 0 0 1 -20 20 h-26 a20 20 0 0 1 -20 -20 z" fill="${color}"/>
    <path d="M88 40 h10 a16 16 0 0 1 0 32 h-10" fill="none" stroke="${color}" stroke-width="8"/>
    <path d="M22 26 h66" stroke="rgba(0,0,0,0.15)" stroke-width="3"/>
    <text x="55" y="66" font-size="26" text-anchor="middle" dominant-baseline="middle">${emoji}</text>
  </svg>`;
}

const PRODUCT_NAMES = {
  frases:['Bom dia, Café','Café & Código','Segura essa','Modo Turbo','Foco Total','Café antes de tudo'],
  games:['Level Up','Game Over? Nunca','Player One','Respawn Time','Boss Fight','Combo Perfeito'],
  futebol:['Camisa 10','Gol de Placa','Torcedor Raiz','Craque da Casa','Bola Rolando','Time do Coração'],
  filmes:['Sessão Pipoca','Cinéfilo Oficial','Maratona Total','Diretor de Cena','Clássico Cult'],
  casais:['Nós Dois','Metade da Laranja','Meu Par','Amor de Caneca','Café a Dois'],
  pets:['Amo Meu Pet','Vira-Lata Caramelo','Miau Power','Melhor Amigo','Patinha no Coração'],
  empresas:['Corporativa Slim','Marca Própria Pro','Executivo Premium','Equipe Fera'],
  formaturas:['Formatura 2026','Diploma na Mão','Turma do Bem','Conquista Feita'],
  bebes:['Chá de Bebê','Mamãe de Primeira','Bebê a Bordo','Primeiro Ano'],
  familia:['Nossa Família','Casa Cheia','Domingo em Família','Raiz e Amor'],
};

function generateProducts(){
  const products = [];
  let id = 1;
  CATEGORIES.forEach((cat, ci) => {
    const names = PRODUCT_NAMES[cat.id];
    const count = cat.id === 'frases' || cat.id === 'games' ? 3 : 2;
    for(let i=0;i<count;i++){
      const color = MUG_COLORS[(ci+i) % MUG_COLORS.length];
      const price = (29.9 + (id % 6) * 5 + (i*3.5)).toFixed(2).replace('.', ',');
      const stock = (id * 7) % 15;
      products.push({
        id:'p'+id,
        name: names[i % names.length] + (i>=names.length ? ' II' : ''),
        category: cat.id,
        categoryName: cat.name,
        price: parseFloat(price.replace(',', '.')),
        stock: stock,
        color: color,
        emoji: cat.icon,
        material: 'Cerâmica premium 350ml',
        capacidade: '350ml',
        producao: '2 a 4 dias úteis',
        descricao: `Caneca personalizada da coleção ${cat.name}, feita em cerâmica de alta qualidade com acabamento brilhante e impressão duradoura. Perfeita para presentear ou usar no dia a dia.`
      });
      id++;
    }
  });
  return products;
}

const PRODUCTS = generateProducts();

const TESTIMONIALS = [
  { name:'Marina Alves', role:'Cliente desde 2023', text:'A caneca personalizada ficou incrível, exatamente como eu imaginei. Chegou rápido e muito bem embalada!', stars:5 },
  { name:'Rafael Souza', role:'Empresa parceira', text:'Encomendamos 50 canecas para nossa equipe e o resultado superou as expectativas. Qualidade impecável.', stars:5 },
  { name:'Camila Torres', role:'Cliente fiel', text:'Já comprei três vezes e todas as vezes o capricho é o mesmo. Recomendo demais a personalização!', stars:5 },
  { name:'Diego Martins', role:'Presente de formatura', text:'Dei de presente pro meu irmão na formatura e ele amou o simulador de personalização, ficou muito real.', stars:4 },
  { name:'Beatriz Lima', role:'Cliente nova', text:'Atendimento rápido pelo WhatsApp e a caneca ficou linda. Virei cliente fiel da Umãs Canecas.', stars:5 },
];

const FAQS = [
  { q:'Qual o prazo de produção das canecas personalizadas?', a:'O prazo médio de produção é de 2 a 4 dias úteis, variando conforme a complexidade da personalização e a quantidade do pedido.' },
  { q:'Posso enviar minha própria arte ou foto?', a:'Sim! No simulador "Monte sua Caneca" você pode adicionar texto personalizado, e para artes ou fotos específicas basta falar com a gente pelo WhatsApp.' },
  { q:'As canecas podem ir ao micro-ondas e lava-louças?', a:'As canecas brancas e coloridas são próprias para micro-ondas e lava-louças. As mágicas e glitter recomendamos lavagem à mão para preservar o efeito.' },
  { q:'Qual a forma de pagamento aceita?', a:'Aceitamos Pix, cartão de crédito em até 12x e boleto bancário para pedidos corporativos.' },
  { q:'Fazem entrega para todo o Brasil?', a:'Sim, entregamos para todo o território nacional através dos Correios e transportadoras parceiras.' },
  { q:'Existe pedido mínimo para empresas?', a:'Para pedidos corporativos com identidade visual exclusiva, o mínimo é de 20 unidades por modelo.' },
];

/* ============================================================
   2. ESTADO GLOBAL
   ============================================================ */

const state = {
  favorites: JSON.parse(localStorage.getItem('uc_favorites') || '[]'),
  cart: JSON.parse(localStorage.getItem('uc_cart') || '[]'),
  activeCategory: 'todas',
  searchTerm: '',
  testimonialIndex: 0,
};

function persist(){
  localStorage.setItem('uc_favorites', JSON.stringify(state.favorites));
  localStorage.setItem('uc_cart', JSON.stringify(state.cart));
}

/* ============================================================
   3. UTILITÁRIOS
   ============================================================ */

function formatBRL(value){
  return 'R$ ' + value.toFixed(2).replace('.', ',');
}

async function enviarPedido(nome, email, telefone, observacoes) {

    const produtos = state.cart.map(item =>
        `${item.quantity}x ${item.name} - ${formatBRL(item.price * item.quantity)}`
    ).join("\n");

    const total = formatBRL(
    state.cart.reduce((soma, item) => {
        return soma + item.price * item.quantity;
    }, 0)
);

    const mensagem = `
Cliente: ${nome}

Email: ${email}

Telefone: ${telefone}

Produtos:

${produtos}

Total: ${total}

Observações:
${observacoes || "Nenhuma"}
`;

    await emailjs.send(
        "service_reeuhs1",
        "template_o5828ow",
        {
            name: nome,
            time: new Date().toLocaleString("pt-BR"),
            message: mensagem
        }
    );

    const textoWhatsapp = encodeURIComponent(mensagem);

    window.open(
        `https://wa.me/5587981740587?text=${textoWhatsapp}`,
        "_blank"
    );
}

function showToast(message, icon='fa-circle-check'){
  const toast = document.getElementById('toast');
  toast.innerHTML = `<i class="fa-solid ${icon}"></i><span>${message}</span>`;
  toast.classList.add('show');
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => toast.classList.remove('show'), 2600);
}

function attachRipple(btn){
  btn.addEventListener('click', function(e){
    const rect = this.getBoundingClientRect();
    const ripple = document.createElement('span');
    ripple.className = 'ripple';
    const size = Math.max(rect.width, rect.height);
    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = (e.clientX - rect.left - size/2) + 'px';
    ripple.style.top = (e.clientY - rect.top - size/2) + 'px';
    this.appendChild(ripple);
    setTimeout(() => ripple.remove(), 650);
  });
}

/* ============================================================
   4. LOADER INICIAL
   ============================================================ */

window.addEventListener('load', () => {
  const loader = document.getElementById('loader');
  setTimeout(() => loader.classList.add('hidden'), 500);
});

/* ============================================================
   5. HEADER — scroll state + mobile menu
   ============================================================ */

const header = document.getElementById('header');
window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 40);
  toggleBackToTop();
  updateActiveNavLink();
}, { passive:true });

const hamburger = document.getElementById('hamburger');
const mainNav = document.getElementById('mainNav');
const mobileNavOverlay = document.getElementById('mobileNavOverlay');

function closeMobileNav(){
  hamburger.classList.remove('open');
  mainNav.classList.remove('open');
  mobileNavOverlay.classList.remove('show');
}
hamburger.addEventListener('click', () => {
  const isOpen = mainNav.classList.toggle('open');
  hamburger.classList.toggle('open', isOpen);
  mobileNavOverlay.classList.toggle('show', isOpen);
});
mobileNavOverlay.addEventListener('click', closeMobileNav);
document.querySelectorAll('.nav-link').forEach(link => link.addEventListener('click', closeMobileNav));

function updateActiveNavLink(){
  const sections = ['home','catalogo','categorias','personalizadas','sobre','contato'];
  let current = sections[0];
  for(const id of sections){
    const el = document.getElementById(id);
    if(el && window.scrollY >= el.offsetTop - 140) current = id;
  }
  document.querySelectorAll('.nav-link').forEach(link => {
    link.classList.toggle('active', link.getAttribute('href') === '#'+current);
  });
}

/* ============================================================
   6. HERO — parallax + partículas + canvas
   ============================================================ */

const heroBg = document.getElementById('heroBg');
window.addEventListener('scroll', () => {
  const y = window.scrollY;
  if(y < window.innerHeight){
    heroBg.style.transform = `translateY(${y*0.35}px) scale(1.05)`;
  }
}, { passive:true });

(function particles(){
  const canvas = document.getElementById('particles');
  const ctx = canvas.getContext('2d');
  let particlesArr = [];
  let w, h;

  function resize(){
    w = canvas.width = canvas.offsetWidth;
    h = canvas.height = canvas.offsetHeight;
  }
  window.addEventListener('resize', resize);
  resize();

  function createParticles(){
    particlesArr = [];
    const count = window.innerWidth < 760 ? 22 : 45;
    for(let i=0;i<count;i++){
      particlesArr.push({
        x: Math.random()*w,
        y: Math.random()*h,
        r: Math.random()*2 + 0.6,
        speedY: Math.random()*0.4 + 0.1,
        drift: Math.random()*0.6 - 0.3,
        alpha: Math.random()*0.5 + 0.2,
      });
    }
  }
  createParticles();

  function animate(){
    if(!ctx) return;
    ctx.clearRect(0,0,w,h);
    particlesArr.forEach(p => {
      p.y -= p.speedY;
      p.x += p.drift;
      if(p.y < -5){ p.y = h+5; p.x = Math.random()*w; }
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI*2);
      ctx.fillStyle = `rgba(255,122,0,${p.alpha})`;
      ctx.fill();
    });
    requestAnimationFrame(animate);
  }
  animate();
})();

/* ============================================================
   7. BACK TO TOP
   ============================================================ */

const backToTop = document.getElementById('backToTop');
function toggleBackToTop(){
  backToTop.classList.toggle('show', window.scrollY > 500);
}
backToTop.addEventListener('click', () => window.scrollTo({ top:0, behavior:'smooth' }));

/* ============================================================
   8. SCROLL REVEAL — Intersection Observer
   ============================================================ */

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      entry.target.classList.add('in-view');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold:0.15 });

function observeReveal(){
  document.querySelectorAll('.reveal-scroll:not(.in-view)').forEach(el => revealObserver.observe(el));
}

/* ============================================================
   9. CATEGORIAS
   ============================================================ */

function renderCategories(){
  const grid = document.getElementById('categoryGrid');
  grid.innerHTML = CATEGORIES.map(cat => `
    <div class="category-card reveal-scroll in-view" data-cat="${cat.id}" tabindex="0" role="button" aria-label="Filtrar por ${cat.name}">
      <span class="category-icon">${cat.icon}</span>
      <h3>${cat.name}</h3>
    </div>
  `).join('');

  grid.querySelectorAll('.category-card').forEach(card => {
    card.addEventListener('click', () => {
      const cat = card.dataset.cat;
      setActiveCategory(cat);
      document.getElementById('catalogo').scrollIntoView({ behavior:'smooth' });
    });
  });
}

function setActiveCategory(cat){
  state.activeCategory = cat;
  document.querySelectorAll('.category-card').forEach(c => c.classList.toggle('active', c.dataset.cat === cat));
  document.querySelectorAll('.filter-chip').forEach(c => c.classList.toggle('active', c.dataset.filter === cat));
  renderProducts();
}

/* ============================================================
   10. FILTROS DO CATÁLOGO
   ============================================================ */

function renderFilters(){
  const wrap = document.getElementById('catalogFilters');
  const chips = CATEGORIES.map(cat => `<button class="filter-chip" data-filter="${cat.id}">${cat.icon} ${cat.name}</button>`).join('');
  wrap.insertAdjacentHTML('beforeend', chips);
  wrap.querySelectorAll('.filter-chip').forEach(chip => {
    chip.addEventListener('click', () => setActiveCategory(chip.dataset.filter));
  });
}

/* ============================================================
   11. CATÁLOGO — render + busca + filtro
   ============================================================ */

function getFilteredProducts(){
  const term = state.searchTerm.trim().toLowerCase();
  return PRODUCTS.filter(p => {
    const matchCat = state.activeCategory === 'todas' || p.category === state.activeCategory;
    const matchTerm = !term ||
      p.name.toLowerCase().includes(term) ||
      p.categoryName.toLowerCase().includes(term) ||
      p.category.toLowerCase().includes(term);
    return matchCat && matchTerm;
  });
}

function stockLabel(stock){
  if(stock === 0) return { text:'Esgotado', cls:'zero' };
  if(stock <= 4) return { text:`Últimas ${stock} unidades`, cls:'low' };
  return { text:`${stock} em estoque`, cls:'' };
}

function renderProducts(){
  const grid = document.getElementById('productGrid');
  const empty = document.getElementById('catalogEmpty');
  const list = getFilteredProducts();

  document.getElementById('productCounter').textContent = PRODUCTS.length;
  document.getElementById('searchCount').textContent = state.searchTerm
    ? `${list.length} resultado(s) para "${state.searchTerm}"`
    : '';

  empty.hidden = list.length !== 0;
  grid.innerHTML = list.map(p => {
    const isFav = state.favorites.includes(p.id);
    const st = stockLabel(p.stock);
    return `
    <div class="product-card show" data-id="${p.id}">
      ${p.stock <= 4 ? `<span class="product-badge ${p.stock===0?'out':''}">${p.stock===0?'Esgotado':'Últimas unid.'}</span>` : ''}
      <button class="product-fav ${isFav?'active':''}" data-id="${p.id}" aria-label="Favoritar">
        <i class="fa-${isFav?'solid':'regular'} fa-heart"></i>
      </button>
      <div class="product-media">
        ${mugIconSVG(p.color, p.emoji)}
        <div class="product-quick">
          <button class="quick-view-btn" data-id="${p.id}"><i class="fa-solid fa-eye"></i> Ver detalhes</button>
        </div>
      </div>
      <div class="product-info">
        <p class="product-cat">${p.categoryName}</p>
        <h3 class="product-name">${p.name}</h3>
        <p class="product-stock ${st.cls}">${st.text}</p>
        <div class="product-footer">
          <span class="product-price">${formatBRL(p.price)}</span>
          <button class="product-buy" data-id="${p.id}" ${p.stock===0?'disabled':''} aria-label="Comprar">
            <i class="fa-solid fa-cart-plus"></i>
          </button>
        </div>
      </div>
    </div>`;
  }).join('');

  // eventos
  grid.querySelectorAll('.product-fav').forEach(btn => btn.addEventListener('click', (e) => {
    e.stopPropagation();
    toggleFavorite(btn.dataset.id);
  }));
  grid.querySelectorAll('.quick-view-btn').forEach(btn => btn.addEventListener('click', (e) => {
    e.stopPropagation();
    openProductModal(btn.dataset.id);
  }));
  grid.querySelectorAll('.product-buy').forEach(btn => btn.addEventListener('click', (e) => {
    e.stopPropagation();
    addToCart(btn.dataset.id);
  }));
  grid.querySelectorAll('.product-media').forEach(media => {
    media.addEventListener('click', () => openProductModal(media.closest('.product-card').dataset.id));
  });
}

/* ============================================================
   12. BUSCA EM TEMPO REAL
   ============================================================ */

const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');

searchInput.addEventListener('input', () => {
  state.searchTerm = searchInput.value;
  renderProducts();
});
searchBtn.addEventListener('click', () => {
  document.getElementById('catalogo').scrollIntoView({ behavior:'smooth' });
});

/* ============================================================
   13. FAVORITOS
   ============================================================ */

function toggleFavorite(id){
  const idx = state.favorites.indexOf(id);
  if(idx >= 0){
    state.favorites.splice(idx, 1);
    showToast('Removido dos favoritos', 'fa-heart-crack');
  } else {
    state.favorites.push(id);
    showToast('Adicionado aos favoritos!', 'fa-heart');
  }
  persist();
  renderProducts();
  renderFavorites();
  updateBadges();
}

function renderFavorites(){
  const wrap = document.getElementById('favItems');
  const emptyMsg = document.getElementById('favEmptyMsg');
  const favProducts = PRODUCTS.filter(p => state.favorites.includes(p.id));

  emptyMsg.classList.toggle('show', favProducts.length === 0);
  wrap.innerHTML = favProducts.map(p => `
    <div class="fav-item" data-id="${p.id}">
      <div class="cart-item-img">${p.emoji}</div>
      <div class="cart-item-info">
        <p class="cart-item-name">${p.name}</p>
        <p class="cart-item-price">${formatBRL(p.price)}</p>
      </div>
      <div class="fav-item-actions">
        <button class="qty-btn add-fav-cart" data-id="${p.id}" aria-label="Adicionar ao carrinho"><i class="fa-solid fa-cart-plus"></i></button>
        <button class="qty-btn remove-fav" data-id="${p.id}" aria-label="Remover"><i class="fa-solid fa-xmark"></i></button>
      </div>
    </div>
  `).join('');

  wrap.querySelectorAll('.add-fav-cart').forEach(btn => btn.addEventListener('click', () => addToCart(btn.dataset.id)));
  wrap.querySelectorAll('.remove-fav').forEach(btn => btn.addEventListener('click', () => toggleFavorite(btn.dataset.id)));
}

/* ============================================================
   14. CARRINHO
   ============================================================ */

const SHIPPING_FLAT = 14.90;

function addToCart(id, custom=null){
  if(custom){
    state.cart.push({ id:'custom-'+Date.now(), custom, qty:1 });
  } else {
    const existing = state.cart.find(item => item.id === id);
    if(existing){ existing.qty++; }
    else { state.cart.push({ id, qty:1 }); }
  }
  persist();
  renderCart();
  updateBadges();
  showToast('Adicionado ao carrinho!', 'fa-cart-plus');
  openCart();
}

function changeQty(cartIndex, delta){
  const item = state.cart[cartIndex];
  item.qty += delta;
  if(item.qty <= 0){ state.cart.splice(cartIndex, 1); }
  persist();
  renderCart();
  updateBadges();
}

function removeFromCart(cartIndex){
  state.cart.splice(cartIndex, 1);
  persist();
  renderCart();
  updateBadges();
}

function cartItemDetails(item){
  if(item.custom){
    return {
      name: `Caneca ${item.custom.type} personalizada`,
      price: item.custom.price,
      emoji: '🎨',
    };
  }
  const p = PRODUCTS.find(prod => prod.id === item.id);
  return { name:p.name, price:p.price, emoji:p.emoji };
}

function renderCart(){
  const wrap = document.getElementById('cartItems');
  const emptyMsg = document.getElementById('cartEmptyMsg');
  emptyMsg.classList.toggle('show', state.cart.length === 0);

  let subtotal = 0;
  wrap.innerHTML = state.cart.map((item, idx) => {
    const d = cartItemDetails(item);
    subtotal += d.price * item.qty;
    return `
    <div class="cart-item" data-idx="${idx}">
      <div class="cart-item-img">${d.emoji}</div>
      <div class="cart-item-info">
        <p class="cart-item-name">${d.name}</p>
        <p class="cart-item-price">${formatBRL(d.price)}</p>
        <div class="cart-item-qty">
          <button class="qty-btn qty-minus" data-idx="${idx}">−</button>
          <span>${item.qty}</span>
          <button class="qty-btn qty-plus" data-idx="${idx}">+</button>
        </div>
      </div>
      <button class="cart-item-remove" data-idx="${idx}" aria-label="Remover item"><i class="fa-solid fa-trash"></i></button>
    </div>`;
  }).join('');

  const shipping = state.cart.length ? SHIPPING_FLAT : 0;
  const total = subtotal + shipping;

  document.getElementById('cartSubtotal').textContent = formatBRL(subtotal);
  document.getElementById('cartShipping').textContent = formatBRL(shipping);
  document.getElementById('cartTotal').textContent = formatBRL(total);

  wrap.querySelectorAll('.qty-plus').forEach(btn => btn.addEventListener('click', () => changeQty(+btn.dataset.idx, 1)));
  wrap.querySelectorAll('.qty-minus').forEach(btn => btn.addEventListener('click', () => changeQty(+btn.dataset.idx, -1)));
  wrap.querySelectorAll('.cart-item-remove').forEach(btn => btn.addEventListener('click', () => removeFromCart(+btn.dataset.idx)));
}

function updateBadges(){
  document.getElementById('favCount').textContent = state.favorites.length;
  document.getElementById('cartCount').textContent = state.cart.reduce((sum,i) => sum + i.qty, 0);
}

/* --- abrir/fechar drawers --- */

const cartDrawer = document.getElementById('cartDrawer');
const cartOverlay = document.getElementById('cartOverlay');
function openCart(){ cartDrawer.classList.add('show'); cartOverlay.classList.add('show'); }
function closeCart(){ cartDrawer.classList.remove('show'); cartOverlay.classList.remove('show'); }
document.getElementById('cartBtn').addEventListener('click', openCart);
document.getElementById('closeCart').addEventListener('click', closeCart);
cartOverlay.addEventListener('click', closeCart);

const favDrawer = document.getElementById('favDrawer');
const favOverlay = document.getElementById('favOverlay');
function openFav(){ favDrawer.classList.add('show'); favOverlay.classList.add('show'); }
function closeFav(){ favDrawer.classList.remove('show'); favOverlay.classList.remove('show'); }
document.getElementById('favBtn').addEventListener('click', openFav);
document.getElementById('closeFav').addEventListener('click', closeFav);
favOverlay.addEventListener('click', closeFav);

document.getElementById('checkoutBtn').addEventListener('click', async () => {

    if (state.cart.length === 0) {
        showToast('Seu carrinho está vazio', 'fa-triangle-exclamation');
        return;
    }

    const nome = prompt("Digite seu nome:");

    if (!nome) return;

    const email = prompt("Digite seu e-mail:");

    if (!email) return;

    const telefone = prompt("Digite seu telefone:");

    if (!telefone) return;

    const observacoes = prompt("Observações (opcional):") || "";

    try {

        await enviarPedido(nome, email, telefone, observacoes);

        showToast("Pedido enviado com sucesso!", "fa-circle-check");

        state.cart = [];

        persist();

        renderCart();

        updateBadges();

        closeCart();

    } catch (erro) {

        console.error(erro);
        console.error("Erro completo:", erro);

         alert(JSON.stringify(erro));

        showToast("Erro ao enviar pedido.", "fa-circle-xmark");

    }

});

/* ============================================================
   15. MODAL DE PRODUTO
   ============================================================ */

const modalOverlay = document.getElementById('modalOverlay');

function openProductModal(id){
  const p = PRODUCTS.find(prod => prod.id === id);
  if(!p) return;
  const isFav = state.favorites.includes(p.id);

  document.getElementById('modalBody').innerHTML = `
    <div class="modal-media">${mugIconSVGLarge(p.color, p.emoji)}</div>
    <div class="modal-info">
      <p class="product-cat">${p.categoryName}</p>
      <h2>${p.name}</h2>
      <p class="modal-price">${formatBRL(p.price)}</p>
      <p class="modal-desc">${p.descricao}</p>
      <div class="modal-specs">
        <div class="modal-spec"><span>Material</span><strong>${p.material}</strong></div>
        <div class="modal-spec"><span>Capacidade</span><strong>${p.capacidade}</strong></div>
        <div class="modal-spec"><span>Produção</span><strong>${p.producao}</strong></div>
        <div class="modal-spec"><span>Estoque</span><strong>${stockLabel(p.stock).text}</strong></div>
      </div>
      <div class="modal-actions">
        <button class="btn btn-primary btn-ripple" id="modalAddCart" ${p.stock===0?'disabled':''}><i class="fa-solid fa-cart-plus"></i> Adicionar ao carrinho</button>
        <button class="icon-btn" id="modalFavBtn" style="background:#F5F5F5;color:#111;position:static;"><i class="fa-${isFav?'solid':'regular'} fa-heart"></i></button>
      </div>
    </div>
  `;

  document.getElementById('modalAddCart').addEventListener('click', () => { addToCart(p.id); closeModal(); });
  document.getElementById('modalFavBtn').addEventListener('click', () => { toggleFavorite(p.id); openProductModal(p.id); });
  document.querySelectorAll('#modalAddCart, .btn-ripple').forEach(attachRipple);

  modalOverlay.classList.add('show');
}

function mugIconSVGLarge(color, emoji){
  return `
  <svg width="220" height="220" viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="55" cy="104" rx="40" ry="8" fill="#000" opacity="0.08"/>
    <path d="M20 26 h68 v58 a20 20 0 0 1 -20 20 h-28 a20 20 0 0 1 -20 -20 z" fill="${color}"/>
    <path d="M88 42 h10 a16 16 0 0 1 0 32 h-10" fill="none" stroke="${color}" stroke-width="9"/>
    <path d="M20 26 h68" stroke="rgba(0,0,0,0.15)" stroke-width="3"/>
    <text x="55" y="68" font-size="30" text-anchor="middle" dominant-baseline="middle">${emoji}</text>
  </svg>`;
}

function closeModal(){ modalOverlay.classList.remove('show'); }
document.getElementById('closeModal').addEventListener('click', closeModal);
modalOverlay.addEventListener('click', (e) => { if(e.target === modalOverlay) closeModal(); });

/* ============================================================
   16. MONTE SUA CANECA — simulador em tempo real
   ============================================================ */

const customState = { type:'branca', color:'#FFFFFF', text:'Seu texto', font:'Poppins', fontColor:'#111111' };

const mugBody = document.getElementById('mugBody');
const mugText = document.getElementById('mugText');
const mugGlitter = document.getElementById('mugGlitter');
const mugTextInput = document.getElementById('mugTextInput');
const mugFontSelect = document.getElementById('mugFontSelect');
const mugPriceEl = document.getElementById('mugPrice');

const TYPE_BASE_PRICE = { branca:39.90, magica:54.90, colorida:44.90, glitter:59.90 };

function updateMugPreview(){
  mugText.textContent = customState.text || 'Seu texto';
  mugText.setAttribute('font-family', customState.font);
  mugText.setAttribute('fill', customState.fontColor);

  if(customState.type === 'magica'){
    mugBody.setAttribute('fill', '#2b2b2b');
  } else if(customState.type === 'glitter'){
    mugBody.setAttribute('fill', customState.color);
    mugGlitter.setAttribute('opacity', '0.35');
  } else {
    mugBody.setAttribute('fill', customState.color);
  }
  if(customState.type !== 'glitter'){ mugGlitter.setAttribute('opacity', '0'); }

  const price = TYPE_BASE_PRICE[customState.type];
  mugPriceEl.textContent = formatBRL(price);
}

document.getElementById('mugTypeGroup').addEventListener('click', (e) => {
  const btn = e.target.closest('.chip');
  if(!btn) return;
  document.querySelectorAll('#mugTypeGroup .chip').forEach(c => c.classList.remove('active'));
  btn.classList.add('active');
  customState.type = btn.dataset.type;
  document.getElementById('mugColorWrap').style.display = customState.type === 'magica' ? 'none' : 'block';
  updateMugPreview();
});

document.getElementById('mugColorGroup').addEventListener('click', (e) => {
  const btn = e.target.closest('.color-dot');
  if(!btn) return;
  document.querySelectorAll('#mugColorGroup .color-dot').forEach(c => c.classList.remove('active'));
  btn.classList.add('active');
  customState.color = btn.dataset.color;
  updateMugPreview();
});

document.getElementById('mugFontColorGroup').addEventListener('click', (e) => {
  const btn = e.target.closest('.color-dot');
  if(!btn) return;
  document.querySelectorAll('#mugFontColorGroup .color-dot').forEach(c => c.classList.remove('active'));
  btn.classList.add('active');
  customState.fontColor = btn.dataset.color;
  updateMugPreview();
});

mugTextInput.addEventListener('input', () => {
  customState.text = mugTextInput.value;
  updateMugPreview();
});
mugFontSelect.addEventListener('change', () => {
  customState.font = mugFontSelect.value;
  updateMugPreview();
});

document.getElementById('addCustomToCart').addEventListener('click', () => {
  addToCart(null, {
    type: customState.type,
    color: customState.color,
    text: customState.text,
    font: customState.font,
    fontColor: customState.fontColor,
    price: TYPE_BASE_PRICE[customState.type],
  });
});

updateMugPreview();

/* ============================================================
   17. DEPOIMENTOS — slider automático
   ============================================================ */

function renderTestimonials(){
  const track = document.getElementById('testimonialTrack');
  const dotsWrap = document.getElementById('testimonialDots');

  track.innerHTML = TESTIMONIALS.map(t => `
    <div class="testimonial-card">
      <div class="testimonial-inner">
        <div class="testimonial-stars">${'★'.repeat(t.stars)}${'☆'.repeat(5-t.stars)}</div>
        <p class="testimonial-text">"${t.text}"</p>
        <div class="testimonial-person">
          <div class="testimonial-avatar">${t.name.charAt(0)}</div>
          <div>
            <p class="testimonial-name">${t.name}</p>
            <p class="testimonial-role">${t.role}</p>
          </div>
        </div>
      </div>
    </div>
  `).join('');

  dotsWrap.innerHTML = TESTIMONIALS.map((_, i) => `<span class="tdot ${i===0?'active':''}" data-i="${i}"></span>`).join('');
  dotsWrap.querySelectorAll('.tdot').forEach(dot => dot.addEventListener('click', () => goToTestimonial(+dot.dataset.i)));
}

function goToTestimonial(i){
  state.testimonialIndex = i;
  const track = document.getElementById('testimonialTrack');
  track.style.transform = `translateX(-${i*100}%)`;
  document.querySelectorAll('.tdot').forEach((d, idx) => d.classList.toggle('active', idx===i));
}

let testimonialTimer = setInterval(() => {
  const next = (state.testimonialIndex + 1) % TESTIMONIALS.length;
  goToTestimonial(next);
}, 5000);

/* ============================================================
   18. GALERIA INSTAGRAM
   ============================================================ */

function renderInstagram(){
  const grid = document.getElementById('instaGrid');
  grid.innerHTML = PRODUCTS.slice(0, 12).map(p => `
    <div class="insta-item">
      <i class="fa-solid fa-mug-hot mug-icon" style="color:${p.color}"></i>
      <div class="insta-overlay">
        <i class="fa-solid fa-heart"></i>
        <span>Ver no catálogo</span>
      </div>
    </div>
  `).join('');
  grid.querySelectorAll('.insta-item').forEach((item, i) => {
    item.addEventListener('click', () => openProductModal(PRODUCTS[i].id));
  });
}

/* ============================================================
   19. FAQ ACCORDION
   ============================================================ */

function renderFAQ(){
  const wrap = document.getElementById('faqList');
  wrap.innerHTML = FAQS.map((f, i) => `
    <div class="faq-item reveal-scroll in-view" data-i="${i}">
      <button class="faq-question">
        <span>${f.q}</span>
        <i class="fa-solid fa-plus"></i>
      </button>
      <div class="faq-answer"><p>${f.a}</p></div>
    </div>
  `).join('');

  wrap.querySelectorAll('.faq-item').forEach(item => {
    const question = item.querySelector('.faq-question');
    const answer = item.querySelector('.faq-answer');
    question.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      wrap.querySelectorAll('.faq-item.open').forEach(other => {
        other.classList.remove('open');
        other.querySelector('.faq-answer').style.maxHeight = null;
      });
      if(!isOpen){
        item.classList.add('open');
        answer.style.maxHeight = answer.scrollHeight + 'px';
      }
    });
  });
}

/* ============================================================
   20. FORMULÁRIO DE CONTATO — validação
   ============================================================ */

const contactForm = document.getElementById('contactForm');
contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  let valid = true;

  const name = document.getElementById('cName');
  const email = document.getElementById('cEmail');
  const phone = document.getElementById('cPhone');
  const msg = document.getElementById('cMsg');

  const errName = document.getElementById('errName');
  const errEmail = document.getElementById('errEmail');
  const errPhone = document.getElementById('errPhone');
  const errMsg = document.getElementById('errMsg');

  [name, email, phone, msg].forEach(f => f.closest('.form-group').classList.remove('error'));
  [errName, errEmail, errPhone, errMsg].forEach(e => e.textContent = '');

  if(name.value.trim().length < 2){
    errName.textContent = 'Informe seu nome completo.';
    name.closest('.form-group').classList.add('error');
    valid = false;
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if(!emailRegex.test(email.value.trim())){
    errEmail.textContent = 'Informe um e-mail válido.';
    email.closest('.form-group').classList.add('error');
    valid = false;
  }
  const phoneRegex = /^[\d\s()+-]{8,}$/;
  if(!phoneRegex.test(phone.value.trim())){
    errPhone.textContent = 'Informe um telefone válido.';
    phone.closest('.form-group').classList.add('error');
    valid = false;
  }
  if(msg.value.trim().length < 5){
    errMsg.textContent = 'Escreva uma mensagem um pouco maior.';
    msg.closest('.form-group').classList.add('error');
    valid = false;
  }

  if(valid){
    showToast('Mensagem enviada com sucesso!', 'fa-paper-plane');
    contactForm.reset();
  } else {
    showToast('Confira os campos destacados.', 'fa-triangle-exclamation');
  }
});

/* ============================================================
   21. INICIALIZAÇÃO
   ============================================================ */

function init(){
  document.getElementById('year').textContent = new Date().getFullYear();

  renderCategories();
  renderFilters();
  renderProducts();
  renderFavorites();
  renderCart();
  renderTestimonials();
  renderInstagram();
  renderFAQ();
  updateBadges();

  document.querySelectorAll('.btn-ripple').forEach(attachRipple);
  observeReveal();

  // re-observa elementos adicionados dinamicamente após pequenas esperas
  setTimeout(observeReveal, 300);
}

document.addEventListener('DOMContentLoaded', init);

// pausa slider ao interagir com o mouse
const slider = document.getElementById('testimonialSlider');
slider.addEventListener('mouseenter', () => clearInterval(testimonialTimer));
slider.addEventListener('mouseleave', () => {
  testimonialTimer = setInterval(() => {
    const next = (state.testimonialIndex + 1) % TESTIMONIALS.length;
    goToTestimonial(next);
  }, 5000);
});

// fecha overlays com ESC
document.addEventListener('keydown', (e) => {
  if(e.key === 'Escape'){
    closeCart(); closeFav(); closeModal(); closeMobileNav();
  }
});
