const productsDiv = document.getElementById("products");

const products = [
  { id: "artisan-serum", name: "Set de sérum artesanal", price: 9.99, category: "Sets", path: "/src/assets/products/p1.png", column: 0, row: 0, oldPrice: 12.99 },
  { id: "botanical-oil", name: "Aceite facial botánico", price: 9.99, category: "Rostro", path: "/src/assets/products/p2.png", column: 1, row: 0 },
  { id: "day-cream", name: "Crema de día", price: 12.99, category: "Rostro", path: "/src/assets/products/p3.png", column: 2, row: 0 },
  { id: "cleansing-bars", name: "Jabones limpiadores", price: 7.99, category: "Cuerpo", path: "/src/assets/products/p4.png", column: 3, row: 0, oldPrice: 9.99 },
  { id: "gua-sha", name: "Gua sha y bruma", price: 9.99, category: "Rostro", path: "/src/assets/products/p5.png", column: 0, row: 1 },
  { id: "body-cream", name: "Trío de crema corporal", price: 12.99, category: "Cuerpo", path: "/src/assets/products/p6.png", column: 1, row: 1 },
  { id: "lip-eye", name: "Bálsamo y crema de ojos", price: 9.99, category: "Rostro", path: "/src/assets/products/p7.png", column: 2, row: 1 },
  { id: "bath-ritual", name: "Ritual de baño botánico", price: 12.99, category: "Cuerpo", path: "/src/assets/products/p8.png", column: 0, row: 0 },
  { id: "steam-blend", name: "Mezcla de vapor facial", price: 9.99, category: "Rostro", path: "/src/assets/products/p9.png", column: 1, row: 0 },
  { id: "eye-gels", name: "Parches reutilizables", price: 12.99, category: "Rostro", path: "/src/assets/products/p10.png", column: 3, row: 0 },
  { id: "lip-scrub", name: "Exfoliante labial", price: 7.99, category: "Rostro", path: "/src/assets/products/p11.png", column: 0, row: 1, oldPrice: 9.99 },
  { id: "clay-mask", name: "Set de mascarilla de arcilla", price: 12.99, category: "Sets", path: "/src/assets/products/p12.png", column: 1, row: 1 },
  { id: "mist", name: "Bruma hidratante", price: 9.99, category: "Rostro", path: "/src/assets/products/p13.png", column: 2, row: 1 },
  { id: "tea-blend", name: "Infusión de bienestar", price: 9.99, category: "Cuerpo", path: "/src/assets/products/p14.png", column: 3, row: 1 }
];

const euro = (amount) => `${amount.toFixed(2).replace(".", ",")}€`;

function displayProducts() {
  if (!productsDiv) return;
  productsDiv.innerHTML = products.map((product) => `
    <article class="">
      <div class="relative rounded-xs group overflow-hidden">
      <div class="bg-no-repeat bg-cover aspect-3/4 cursor-pointer rounded-xs">
        <img src="${product.path}" alt="${product.name}" class="w-full h-full object-cover transition-all duration-300 group-hover:scale-105">
        <div class="absolute inset-0 group-hover:bg-text-dark/20"></div>
        <button class="absolute grid items-center justify-center cursor-pointer top-2 right-2 w-6 h-6 bg-white/85 rounded-full text-text-dark transition-all duration-300 hover:bg-white hover:text-text-light hover:shadow-lg shadow-accent" type="button">
          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-heart preview-icon"><path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5"/></svg>
        </button>
        <button class="absolute grid items-center justify-center cursor-pointer right-2 bottom-2 w-6 h-6 bg-white rounded-xs text-text-dark transition-allduration-300 hover:text-text-light hover:shadow-lg shadow-accent" type="button">
          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-plus preview-icon"><path d="M5 12h14"/><path d="M12 5v14"/></svg>
        </button>
      </div>
      </div>
      <p class="font-serif text-sm mt-2 text-bg">${product.name}</p>
      <p class="text-sm text-text-light">${product.oldPrice ? `<span class="text-text-light/50"> ${euro(product.oldPrice)}</span>` : ""} ${euro(product.price)}</p>
    </article>
  `).join("");
}

displayProducts();