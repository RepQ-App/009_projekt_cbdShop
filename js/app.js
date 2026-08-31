import { productsData } from './data/products.js';
import { ProductService } from './services/ProductService.js';
import { CartService } from './services/CartService.js';

class ProductRenderer {
  #service;

  constructor(productService) {
    this.#service = productService;
  }

  // Abstrakcia: vykreslenie všetkých kategórií jedným volaním
  renderAllCategories() {
    this.#renderCategory('novinky', 'products-novinky');
    this.#renderCategory('akcie', 'products-akcie');
    this.#renderCategory('vypredaj', 'products-vypredaj');
  }

  #renderCategory(category, containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;

    const products = this.#service.getByCategory(category);
    container.innerHTML = products.map(product => this.#createProductCardHTML(product)).join('');
  }

 #createProductCardHTML(product) {
    return `
      <div class="product-card product-item" data-id="${product.id}">
          <div class="row">
              <div class="col-xs-5 col-sm-4">
                  <div class="categoryProductImage">
                      <img src="${product.image}" alt="${product.name}" class="img-responsive">
                  </div>
              </div>
              <div class="col-xs-7 col-sm-8">
                  <div class="categoryProductInfoTitle">${product.name}</div>
                  <div class="product-meta-tags">
                      ${product.cbd !== "0%" ? `<span class="badge-cbd">CBD ${product.cbd}</span>` : ''}
                      ${product.thc !== "0.0%" ? `<span class="badge-cbd" style="background:#fff3e0; color:#e65100;">THC ${product.thc}</span>` : ''}
                  </div>
                  <div class="categoryProductDescription">${product.description}</div>
              </div>
          </div>
          <div class="product-card-footer">
              <div class="categoryProductPrice">${product.price} ${product.unit}</div>
              <div class="categoryIcons">
                  <a href="#" class="btn-add-cart" data-id="${product.id}" title="Pridať do košíka">
                      <span class="glyphicon glyphicon-shopping-cart" aria-hidden="true"></span>
                      <span>Kúpiť</span>
                  </a>
              </div>
          </div>
      </div>
    `;
  }
}

// Agent-Centric API Interface (umožňuje AI agentovi nakupovať bez klikania na UI)
class AgentAPI {
  #productService;
  #cartService;

  constructor(productService, cartService) {
    this.#productService = productService;
    this.#cartService = cartService;
  }

  addToCart(productId, quantity = 1) {
    const product = this.#productService.getProductById(productId);
    const cart = this.#cartService.addItem(product, quantity);
    console.log(`[AgentAPI]: Pridané '${product.name}' (x${quantity}). Celkom: ${this.#cartService.getTotalPrice()} €`);
    return { success: true, cart, total: this.#cartService.getTotalPrice() };
  }

  getCart() {
    return {
      items: this.#cartService.getItems(),
      totalPrice: this.#cartService.getTotalPrice()
    };
  }
}

// Inicializácia aplikácie
document.addEventListener('DOMContentLoaded', () => {
  const productService = new ProductService(productsData);
  const cartService = new CartService();
  const renderer = new ProductRenderer(productService);

  // Vykreslenie do DOM
  renderer.renderAllCategories();

  // Expozícia API pre AI Agenta (dostupné globálne cez window.CBDShopAgent)
  window.CBDShopAgent = new AgentAPI(productService, cartService);

  // UI Event Delegation pre košík
  document.body.addEventListener('click', (e) => {
    const btn = e.target.closest('.btn-add-cart');
    if (btn) {
      e.preventDefault();
      const productId = btn.dataset.id;
      window.CBDShopAgent.addToCart(productId, 1);
      alert(`Produkt bol pridaný do košíka! (Celková suma: ${window.CBDShopAgent.getCart().totalPrice} €)`);
    }
  });
});