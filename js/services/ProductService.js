export class ProductService {
  #products;

  constructor(products = []) {
    this.#products = products;
  }

  // Zapuzdrený prístup k dátam
  getAll() {
    return [...this.#products];
  }

  getByCategory(category) {
    return this.#products.filter(p => p.category === category);
  }

  // Agent-ready akcia: vykonateľná cez API aj cez UI
  getProductById(id) {
    const product = this.#products.find(p => p.id === id);
    if (!product) throw new Error(`Produkt s ID ${id} neexistuje.`);
    return product;
  }
}