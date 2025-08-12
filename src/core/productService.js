export class ProductService {
  constructor(repository) {
    this.repository = repository;
  }

  addProduct(product) {
    if (!product.name || product.name.trim() === "") {
      throw new Error("O nome do produto é obrigatório.");
    }
    this.repository.save(product);
  }

  listProducts() {
    return this.repository.getAll();
  }

  removeProduct(index) {
  const products = this.repository.getAll();
  products.splice(index, 1);
  this.repository.saveAll(products);
}

}
