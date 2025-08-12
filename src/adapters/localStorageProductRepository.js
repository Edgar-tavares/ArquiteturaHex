
import { ProductRepositoryPort } from "../ports/productRepositoryPort.js";

export class LocalStorageProductRepository extends ProductRepositoryPort {
  save(product) {
    const products = this.getAll();
    products.push(product);
    localStorage.setItem("products", JSON.stringify(products));
  }

  getAll() {
    return JSON.parse(localStorage.getItem("products") || "[]");
  }

  saveAll(products) {
  localStorage.setItem("products", JSON.stringify(products));
}

}
