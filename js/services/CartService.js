export class CartService {
  #items = new Map();

  // Zapuzdrená logika pre pridať/odobrať z košíka
  addItem(product, quantity = 1) {
    if (this.#items.has(product.id)) {
      const current = this.#items.get(product.id);
      current.quantity += quantity;
    } else {
      this.#items.set(product.id, { product, quantity });
    }
    return this.getItems();
  }

  getItems() {
    return Array.from(this.#items.values());
  }

  getTotalPrice() {
    return Array.from(this.#items.values()).reduce(
      (total, item) => total + item.product.price * item.quantity, 
      0
    );
  }
}