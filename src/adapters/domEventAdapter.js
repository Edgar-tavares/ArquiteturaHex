
import { ProductService } from "../core/productService.js";
import { LocalStorageProductRepository } from "./localStorageProductRepository.js";

const service = new ProductService(new LocalStorageProductRepository());

document.getElementById("addBtn").addEventListener("click", () => {
  const nameInput = document.getElementById("name");
  try {
    service.addProduct({ name: nameInput.value });
    nameInput.value = "";
    renderProducts();
  } catch (err) {
    alert(err.message);
  }
});

function renderProducts() {
  const list = document.getElementById("productList");
  list.innerHTML = "";

  service.listProducts().forEach((p, i) => {
    const li = document.createElement("li");
    li.textContent = p.name;

    const btnDelete = document.createElement("button");
    btnDelete.textContent = "Excluir";
    btnDelete.style.marginLeft = "15px";
    btnDelete.style.padding = "2px 8px";
    btnDelete.style.backgroundColor = "#ef4444";
    btnDelete.style.color = "white";
    btnDelete.style.border = "none";
    btnDelete.style.borderRadius = "4px";
    btnDelete.style.cursor = "pointer";

    btnDelete.addEventListener("click", () => {
      service.removeProduct(i);
      renderProducts();
    });

    li.appendChild(btnDelete);
    list.appendChild(li);
  });
}

renderProducts();
