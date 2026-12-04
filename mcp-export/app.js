const root = document.querySelector("#page-root");
const cartCount = document.querySelector(".cart-count");
const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");

const products = [
  { id: "artisan-serum", name: "Set de sérum artesanal", price: 9.99, category: "Sets", sheet: "shop-1ac19.png", column: 0, row: 0, oldPrice: 12.99 },
  { id: "botanical-oil", name: "Aceite facial botánico", price: 9.99, category: "Rostro", sheet: "shop-1ac19.png", column: 1, row: 0 },
  { id: "day-cream", name: "Crema de día", price: 12.99, category: "Rostro", sheet: "shop-1ac19.png", column: 2, row: 0 },
  { id: "cleansing-bars", name: "Jabones limpiadores", price: 7.99, category: "Cuerpo", sheet: "shop-1ac19.png", column: 3, row: 0, oldPrice: 9.99 },
  { id: "gua-sha", name: "Gua sha y bruma", price: 9.99, category: "Rostro", sheet: "shop-1ac19.png", column: 0, row: 1 },
  { id: "body-cream", name: "Trío de crema corporal", price: 12.99, category: "Cuerpo", sheet: "shop-1ac19.png", column: 1, row: 1 },
  { id: "lip-eye", name: "Bálsamo y crema de ojos", price: 9.99, category: "Rostro", sheet: "shop-1ac19.png", column: 2, row: 1 },
  { id: "ritual-journal", name: "Diario de belleza", price: 9.99, category: "Sets", sheet: "shop-1ac19.png", column: 3, row: 1 },
  { id: "bath-ritual", name: "Ritual de baño botánico", price: 12.99, category: "Cuerpo", sheet: "shop-b914b.png", column: 0, row: 0 },
  { id: "steam-blend", name: "Mezcla de vapor facial", price: 9.99, category: "Rostro", sheet: "shop-b914b.png", column: 1, row: 0 },
  { id: "hair-duo", name: "Dúo sólido para el cabello", price: 9.99, category: "Cuerpo", sheet: "shop-b914b.png", column: 2, row: 0 },
  { id: "eye-gels", name: "Parches reutilizables", price: 12.99, category: "Rostro", sheet: "shop-b914b.png", column: 3, row: 0 },
  { id: "lip-scrub", name: "Exfoliante labial", price: 7.99, category: "Rostro", sheet: "shop-b914b.png", column: 0, row: 1, oldPrice: 9.99 },
  { id: "clay-mask", name: "Set de mascarilla de arcilla", price: 12.99, category: "Sets", sheet: "shop-b914b.png", column: 1, row: 1 },
  { id: "mist", name: "Bruma hidratante", price: 9.99, category: "Rostro", sheet: "shop-b914b.png", column: 2, row: 1 },
  { id: "tea-blend", name: "Infusión de bienestar", price: 9.99, category: "Cuerpo", sheet: "shop-b914b.png", column: 3, row: 1 }
];

const cart = [
  { id: "botanical-oil", price: 9.99, quantity: 1 },
  { id: "artisan-serum", price: 9.99, quantity: 1 },
  { id: "cleansing-bars", price: 9.99, quantity: 1 }
];

const asset = (file) => `assets/figma/${file}`;
const euro = (amount) => `${amount.toFixed(2).replace(".", ",")}€`;
const productById = (id) => products.find((product) => product.id === id);
const spriteStyle = (product) => {
  const x = product.column * (100 / 3);
  const y = product.row * 100;
  return `background-image:url('${asset(product.sheet)}');background-position:${x}% ${y}%`;
};

function renderHome() {
  const featured = [products[1], products[2], products[8]];
  return `
    <section class="home-hero">
      <img src="${asset("home-a94c2.png")}" alt="Cuidado natural de la piel en un jardín">
      <div class="hero-copy">
        <h1>Boriks</h1>
        <p>SAFE AND GENTLE</p>
      </div>
    </section>
    <section class="home-intro page-section">
      <div class="intro-heading">
        <h2>What drives us, what we create, and where we are headed...</h2>
        <a class="button button-outline" href="#about">LEARN MORE <span aria-hidden="true">→</span></a>
      </div>
      <div class="intro-grid">
        <figure class="intro-card">
          <img src="${asset("home-619b9.png")}" alt="Elaboración artesanal de cuidado facial">
          <figcaption>At Boriks, we believe in a freer, more authentic and conscious kind of beauty.</figcaption>
        </figure>
        <figure class="intro-card">
          <img src="${asset("home-0b3a6.png")}" alt="Productos naturales para el cuidado de la piel">
          <figcaption>Thoughtful ingredients, simple rituals and gentle formulas for your skin.</figcaption>
        </figure>
        <figure class="intro-card">
          <img src="${asset("home-56697.png")}" alt="Rutina de cuidado facial consciente">
          <figcaption>Every detail reflects our passion for a beauty that nourishes skin and soul.</figcaption>
        </figure>
      </div>
    </section>
    <section class="home-bestsellers page-section">
      <h2 class="section-title">THE BEST SELLING PRODUCTS OFFERED</h2>
      <p class="bestseller-subtitle">The new formulas of skincare<br>that gently nurture the freshness and beauty of your skin</p>
      <div class="bestseller-grid">
        ${featured.map((product) => `
          <a class="bestseller-card" href="#product/${product.id}" style="${spriteStyle(product)}" aria-label="${product.name}"></a>
        `).join("")}
      </div>
      <a class="button button-outline" href="#shop">EXPLORE THE SHOP</a>
    </section>
    <section class="newsletter-band">
      <h2>SUSCRIBE!</h2>
      <p>Sign up to our newsletter to receive exclusive news and promotions.</p>
      <form class="newsletter-form">
        <label for="home-newsletter-email">Email address</label>
        <div class="newsletter-controls">
          <input id="home-newsletter-email" name="email" type="email" placeholder="Email address" required>
          <button class="button button-dark" type="submit">SIGN UP</button>
        </div>
        <p class="form-feedback" aria-live="polite"></p>
      </form>
    </section>
    <section class="home-contact page-section">
      <img class="home-contact-image" src="${asset("home-61b20.png")}" alt="Equipo Boriks listo para ayudarte">
      <div class="home-contact-copy">
        <p class="eyebrow">Have any questions?</p>
        <h2 class="section-title">CONTACT US!</h2>
        <p>We love addressing your concerns and providing personalized solutions. We are here to help you find a gentle routine that works for you.</p>
        <a class="button button-dark" href="#contact">CONTACT US <span aria-hidden="true">→</span></a>
      </div>
    </section>`;
}

function renderAbout() {
  return `
    <section class="about-hero">
      <h1>BIENVENIDO A BORIKS</h1>
      <div class="about-hero-copy">
        <p>Welcome to Boriks, where skincare meets simplicity, care, and conscious living. We believe that taking care of your skin should feel safe, gentle, and effortless.</p>
        <p>Born from a passion for thoughtful skincare, Boriks creates vegan products designed to nourish your skin while respecting the world around us. Every product reflects our commitment to quality, authenticity, and responsible beauty.</p>
        <p class="about-mantra">Safe for your skin. Gentle on the planet.</p>
      </div>
    </section>
    <section class="belief-band">
      <p>BEAUTY IS NOT SIMPLY SUPERFICIAL;<br>IT IS A REFLECTION OF SELF-EXPRESSION,<br>SELF-ACCEPTANCE, AND AUTHENTICITY.</p>
    </section>
    <section class="mission-vision page-section">
      <article>
        <img src="${asset("about-56697.png")}" alt="Ingredientes naturales para el cuidado de la piel">
        <h2>OUR MISSION</h2>
        <p>At Boriks, our mission is to make skincare feel safe, simple, and gentle. We create vegan skincare products made with carefully selected ingredients, designed to care for your skin while respecting the world around us.</p>
        <p>We believe effective skincare should never come at the expense of your skin, your values, or the planet.</p>
      </article>
      <article>
        <h2>OUR VISION</h2>
        <p>We envision a world where skincare is a conscious choice—where gentle, effective, and vegan products are accessible to everyone.</p>
        <p>Boriks aims to inspire a new approach to skincare: one that celebrates healthy skin, thoughtful ingredients, and a more responsible relationship with nature.</p>
        <img src="${asset("about-6995f.png")}" alt="Asesoramiento sobre productos de cuidado natural">
      </article>
    </section>
    <section class="values-section page-section">
      <h2>OUR VALUES</h2>
      <div class="values-grid">
        <div class="value-card"><img src="${asset("about-86dcc.png")}" alt=""><span>- Quality Services<br>- Transparency</span></div>
        <div class="value-card"><img src="${asset("about-81b57.png")}" alt=""><span>- Passion.</span></div>
        <div class="value-card"><img src="${asset("about-c2e79.png")}" alt=""><span>- Professional ethics.<br>- Social responsibility.</span></div>
        <div class="value-card"><img src="${asset("about-79a44.png")}" alt=""><span>- Commitment.<br>- Authenticity.</span></div>
      </div>
    </section>
    <section class="follow-band">
      <h2>FOLLOW US!</h2>
      <p>Follow us on social media and stay updated on our latest news and promotions.</p>
      <div class="social-links" aria-label="Redes sociales">
        <a href="#contact" aria-label="Instagram"><img src="${asset("common-b8dca.svg")}" alt=""></a>
        <a href="#contact" aria-label="YouTube"><img src="${asset("common-37cc5.svg")}" alt=""></a>
        <a href="#contact" aria-label="TikTok"><img src="${asset("common-bf443.svg")}" alt=""></a>
        <a href="#contact" aria-label="Facebook"><img src="${asset("common-72c96.svg")}" alt=""></a>
      </div>
    </section>
    <section class="contact-cta page-section">
      <p class="eyebrow">Have any questions?</p>
      <h2 class="section-title">CONTACT US!</h2>
      <p>We love addressing your concerns and providing personalized solutions.</p>
      <a class="button button-dark" href="#contact">CONTACT <span aria-hidden="true">→</span></a>
    </section>`;
}

function renderContact() {
  return `
    <section class="contact-page">
      <h1>CONTACT</h1>
      <div class="contact-info">
        <p>We'd love to hear from you<br>
        Have a question or need assistance? We're here to help. At Boriks, we're always happy to listen to your concerns, answer your questions, and provide personalized solutions.<br>
        Before getting in touch, please make sure to complete the contact form below. The information you provide will help us better understand your needs and offer you the best possible service.<br>
        Once we receive your message, a member of our team will get back to you as soon as possible.<br>
        Thank you for choosing Boriks — Safe and Gentle.</p>
        <h2>CONTACT</h2>
        <p><strong>Whatsapp:</strong> &nbsp;<a href="tel:+346116412543">+346116412543</a><br>
        <strong>Email Address:</strong> &nbsp;<a href="mailto:infoboriks@gmail.com">infoboriks@gmail.com</a></p>
        <h2>FOLLOW US</h2>
        <div class="social-links" aria-label="Redes sociales">
          <a href="#contact" aria-label="Instagram"><img src="${asset("common-b8dca.svg")}" alt=""></a>
          <a href="#contact" aria-label="YouTube"><img src="${asset("common-37cc5.svg")}" alt=""></a>
          <a href="#contact" aria-label="TikTok"><img src="${asset("common-bf443.svg")}" alt=""></a>
          <a href="#contact" aria-label="Facebook"><img src="${asset("common-72c96.svg")}" alt=""></a>
        </div>
      </div>
      <form class="contact-form">
        <label for="contact-name">Name:</label>
        <input id="contact-name" name="name" autocomplete="name" required>
        <label for="contact-email">Email address:</label>
        <input id="contact-email" name="email" type="email" autocomplete="email" required>
        <label for="contact-subject">Subject:</label>
        <input id="contact-subject" name="subject" required>
        <label for="contact-message">Message:</label>
        <textarea id="contact-message" name="message" required></textarea>
        <label class="consent-row"><input name="consent" type="checkbox" required> <span>I have read and agree to the <a href="#contact"><u>Privacy Policy</u></a></span></label>
        <button class="button button-dark" type="submit">Send Message</button>
        <p class="privacy-note">*A privacy policy is a document that explains what personal data we collect and how we keep it private. The purpose of the privacy policy is to inform you about how your data is handled.</p>
        <p class="contact-feedback" aria-live="polite"></p>
      </form>
    </section>`;
}

function renderShop() {
  return `
    <div class="shop-banner" aria-label="Rutinas de belleza">
      <img src="assets/raw-shop/01.png" alt="Mujer mostrando productos de cuidado facial">
      <img src="assets/raw-shop/06.png" alt="Rutina de cuidado de la piel">
      <img src="assets/raw-shop/05.png" alt="Cuidado facial con productos Boriks">
      <img src="${asset("home-56697.png")}" alt="Ritual facial con gua sha">
    </div>
    <h1 class="shop-title">SHOP</h1>
    <div class="shop-toolbar">
      <label class="visually-hidden" for="category-filter">Filtrar productos</label>
      <select id="category-filter">
        <option value="Todos">Filtrar por: Todos</option>
        <option value="Rostro">Rostro</option>
        <option value="Cuerpo">Cuerpo</option>
        <option value="Sets">Sets</option>
      </select>
      <label class="visually-hidden" for="sort-products">Ordenar productos</label>
      <select id="sort-products">
        <option value="featured">Ordenar por: Destacados</option>
        <option value="price-low">Precio: menor a mayor</option>
        <option value="price-high">Precio: mayor a menor</option>
        <option value="name">Nombre</option>
      </select>
    </div>
    <section class="product-grid" aria-label="Productos"></section>
    <nav class="pagination" aria-label="Paginación">
      <button type="button" disabled>‹ Anterior</button>
      <button type="button" aria-current="page">1</button>
      <button type="button">2</button>
      <button type="button">3</button>
      <button type="button">Siguiente ›</button>
    </nav>`;
}

function renderProduct(productId) {
  const product = productById(productId) || products[1];
  return `
    <section class="product-detail">
      <div class="detail-image" style="${spriteStyle(product)}" role="img" aria-label="${product.name}"></div>
      <div class="detail-copy">
        <a class="back-link" href="#shop">‹ Anterior</a>
        <h1>${product.name.toLocaleUpperCase("es")}</h1>
        <p>Una fórmula delicada, elaborada con ingredientes seleccionados para cuidar y nutrir tu piel. Su textura ligera acompaña tu rutina diaria y deja una sensación suave y fresca.</p>
        <div class="detail-prices"><s>${euro(product.price + 2)}</s><strong>${euro(product.price)}</strong></div>
        <div class="detail-actions">
          <div class="quantity-control">
            <button type="button" data-action="detail-quantity" data-step="-1" aria-label="Quitar una unidad">−</button>
            <span class="detail-quantity">1</span>
            <button type="button" data-action="detail-quantity" data-step="1" aria-label="Añadir una unidad">+</button>
          </div>
          <button class="button button-dark" type="button" data-action="add-detail" data-product="${product.id}">AÑADIR A LA CESTA</button>
        </div>
      </div>
    </section>
    <section class="detail-accordion">
      <details open>
        <summary>INGREDIENTES</summary>
        <div>ALCOHOL DENAT., AQUA (WATER), PARFUM (FRAGRANCE), ALPHA-ISOMETHYL IONONE, LIMONENE, LINALYL ACETATE, PINENE, POGOSTEMON CABLIN OIL.</div>
      </details>
      <details>
        <summary>BENEFICIOS CLAVE</summary>
        <div>Una rutina suave que ayuda a mantener la hidratación y el confort de la piel. Fórmula vegana, pensada para el uso diario.</div>
      </details>
      <details>
        <summary>ENVÍOS, CAMBIOS Y DEVOLUCIONES</summary>
        <div><strong>Métodos de envío</strong><br>Entrega en domicilio y puntos de recogida. Envío gratuito a partir de 49€.<br><br><strong>Cambios y devoluciones</strong><br>Puedes solicitar una devolución dentro de los 30 días siguientes a la recepción del pedido.</div>
      </details>
    </section>
    <section class="reviews">
      <div><h2>RESEÑAS</h2><p class="review-score">★★★★★</p><p>5 de 5 &nbsp; · &nbsp; 31 reseñas</p></div>
      <div class="review-list">
        <article class="review"><strong>Rutina de cuidado</strong><p class="review-score">★★★★★</p><p>Una textura muy agradable y un aroma delicado. Mi piel se siente suave.</p></article>
        <article class="review"><strong>Nombre del producto</strong><p class="review-score">★★★★★</p><p>Me encanta incorporar este producto a mi rutina diaria.</p></article>
        <article class="review"><strong>Muy recomendable</strong><p class="review-score">★★★★★</p><p>Ingredientes sencillos y una sensación estupenda después de usarlo.</p></article>
      </div>
    </section>`;
}

function renderCart() {
  const subtotal = cart.reduce((total, item) => total + item.price * item.quantity, 0);
  const shipping = cart.length ? 3.97 : 0;
  return `
    <section class="cart-layout">
      <div class="cart-items">
        <h1>Carrito</h1>
        ${cart.length ? cart.map((item) => {
          const product = productById(item.id);
          return `
          <article class="cart-row" data-cart-id="${item.id}">
            <div class="cart-product-image" style="${spriteStyle(product)}" role="img" aria-label="${product.name}"></div>
            <div class="cart-product-info">
              <h2>${product.name}</h2>
              <div class="quantity-control">
                <button type="button" data-action="cart-quantity" data-id="${item.id}" data-step="-1" aria-label="Quitar una unidad">−</button>
                <span>${item.quantity}</span>
                <button type="button" data-action="cart-quantity" data-id="${item.id}" data-step="1" aria-label="Añadir una unidad">+</button>
              </div>
            </div>
            <div class="cart-row-total">
              <button class="remove-item" type="button" data-action="remove-item" data-id="${item.id}" aria-label="Eliminar producto">⌫</button>
              <span>${euro(item.price * item.quantity)}</span>
            </div>
          </article>
        `; }).join("") : `<p class="empty-cart">Tu carrito está vacío. Descubre nuestros productos y encuentra tu rutina ideal.</p><a class="button button-outline" href="#shop">IR A LA TIENDA</a>`}
      </div>
      <aside class="cart-summary">
        <h2>Resumen de Compra</h2>
        <p class="summary-line"><span>Subtotal</span><span>${euro(subtotal)}</span></p>
        <p class="summary-line"><span>Envío (4h - 72h Laborables)</span><span>${euro(shipping)}</span></p>
        <p class="summary-line summary-total"><span>Total</span><span>${euro(subtotal + shipping)}</span></p>
        <p class="summary-note">Impuestos incluidos</p>
        <button class="button button-dark" type="button" data-action="checkout" ${cart.length ? "" : "disabled"}>REALIZAR PEDIDO</button>
        <p class="contact-feedback checkout-feedback" aria-live="polite"></p>
      </aside>
    </section>`;
}

function renderProducts(filter = "Todos", sort = "featured") {
  let visibleProducts = products.filter((product) => filter === "Todos" || product.category === filter);
  if (sort === "price-low") visibleProducts = [...visibleProducts].sort((a, b) => a.price - b.price);
  if (sort === "price-high") visibleProducts = [...visibleProducts].sort((a, b) => b.price - a.price);
  if (sort === "name") visibleProducts = [...visibleProducts].sort((a, b) => a.name.localeCompare(b.name, "es"));

  const grid = root.querySelector(".product-grid");
  if (!grid) return;
  grid.innerHTML = visibleProducts.map((product) => `
    <article class="product-card" data-product="${product.id}">
      <div class="product-photo" style="${spriteStyle(product)}" role="img" aria-label="${product.name}">
        <button class="product-heart" type="button" data-action="favorite" aria-label="Añadir ${product.name} a favoritos">♡</button>
        <button class="product-add" type="button" data-action="add-product" data-product="${product.id}" aria-label="Añadir ${product.name} al carrito">+</button>
      </div>
      <div class="product-meta">
        <h3>${product.name}</h3>
      </div>
      <p class="product-price">${product.oldPrice ? `<s>${euro(product.oldPrice)}</s>` : ""}${euro(product.price)}</p>
    </article>
  `).join("");
}

function updateCartCount() {
  cartCount.textContent = cart.reduce((total, item) => total + item.quantity, 0);
}

function addToCart(product, quantity = 1) {
  if (!product) return;
  const existing = cart.find((item) => item.id === product.id);
  if (existing) {
    existing.quantity += quantity;
    return;
  }
  cart.push({
    id: product.id,
    price: product.price,
    quantity
  });
}

function currentPage() {
  const [page, itemId] = location.hash.replace(/^#\/?/, "").split("/");
  return { page: page || "home", itemId };
}

function renderPage() {
  const { page, itemId } = currentPage();
  mainNav.classList.remove("is-open");
  menuToggle.setAttribute("aria-expanded", "false");
  if (page === "about") root.innerHTML = renderAbout();
  else if (page === "contact") root.innerHTML = renderContact();
  else if (page === "shop") {
    root.innerHTML = renderShop();
    renderProducts();
  } else if (page === "product") root.innerHTML = renderProduct(itemId);
  else if (page === "cart") root.innerHTML = renderCart();
  else root.innerHTML = renderHome();

  document.querySelectorAll(".main-nav [data-nav]").forEach((link) => {
    link.classList.toggle("is-current", link.dataset.nav === page);
  });
  updateCartCount();
}

function refreshCartPage() {
  if (currentPage().page === "cart") {
    root.innerHTML = renderCart();
    updateCartCount();
  } else {
    updateCartCount();
  }
}

menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("is-open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

document.addEventListener("click", (event) => {
  const actionButton = event.target.closest("[data-action]");
  const productCard = event.target.closest(".product-card");
  const action = actionButton?.dataset.action;

  if (action === "favorite") {
    event.stopPropagation();
    actionButton.classList.toggle("is-favorite");
    actionButton.textContent = actionButton.classList.contains("is-favorite") ? "♥" : "♡";
    return;
  }

  if (action === "add-product" || action === "add-detail") {
    event.stopPropagation();
    const quantity = action === "add-detail" ? Number(root.querySelector(".detail-quantity").textContent) : 1;
    addToCart(productById(actionButton.dataset.product), quantity);
    if (action === "add-detail") {
      actionButton.textContent = "AÑADIDO A LA CESTA";
      window.setTimeout(() => {
        if (actionButton.isConnected) actionButton.textContent = "AÑADIR A LA CESTA";
      }, 1200);
    }
    updateCartCount();
    return;
  }

  if (action === "detail-quantity") {
    const quantityNode = root.querySelector(".detail-quantity");
    quantityNode.textContent = Math.max(1, Number(quantityNode.textContent) + Number(actionButton.dataset.step));
    return;
  }

  if (action === "cart-quantity") {
    const item = cart.find((entry) => entry.id === actionButton.dataset.id);
    if (item) item.quantity = Math.max(1, item.quantity + Number(actionButton.dataset.step));
    refreshCartPage();
    return;
  }

  if (action === "remove-item") {
    const index = cart.findIndex((entry) => entry.id === actionButton.dataset.id);
    if (index >= 0) cart.splice(index, 1);
    refreshCartPage();
    return;
  }

  if (action === "checkout") {
    const feedback = root.querySelector(".checkout-feedback");
    if (feedback) feedback.textContent = "Gracias. El proceso de pago estará disponible próximamente.";
    return;
  }

  if (productCard && !actionButton) {
    location.hash = `product/${productCard.dataset.product}`;
  }
});

document.addEventListener("change", (event) => {
  if (event.target.id === "category-filter" || event.target.id === "sort-products") {
    const filter = root.querySelector("#category-filter").value;
    const sort = root.querySelector("#sort-products").value;
    renderProducts(filter, sort);
  }
});

document.addEventListener("submit", (event) => {
  const form = event.target;
  if (form.matches(".newsletter-form")) {
    event.preventDefault();
    const feedback = form.querySelector(".form-feedback");
    if (feedback) feedback.textContent = "¡Gracias por suscribirte!";
    form.reset();
    return;
  }

  if (form.matches(".contact-form")) {
    event.preventDefault();
    const feedback = form.querySelector(".contact-feedback");
    feedback.textContent = "Gracias por escribirnos. Nos pondremos en contacto contigo pronto.";
    form.reset();
  }
});

window.addEventListener("hashchange", () => {
  renderPage();
  window.scrollTo({ top: 0, behavior: "smooth" });
});

renderPage();
