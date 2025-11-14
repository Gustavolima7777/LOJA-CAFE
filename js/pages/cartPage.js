import { Header } from "../components/header.js";
import { getCart, changeQuantity, removeItem, cartTotal } from "../cart.js";

export function CartPage(root) {
  // limpa página
  root.innerHTML = "";
  root.appendChild(Header());

  // título
  const title = document.createElement("h1");
  title.className = "page-title";
  title.textContent = "Carrinho";
  root.appendChild(title);

  // container da página
  const container = document.createElement("div");
  container.className = "cart-page";
  root.appendChild(container);

  const cart = getCart();

  // carrinho vazio
  if (cart.length === 0) {
    const empty = document.createElement("p");
    empty.className = "cart-empty";
    empty.textContent = "Seu carrinho está vazio.";
    container.appendChild(empty);
    return;
  }

  // lista de itens
  const list = document.createElement("div");
  list.className = "cart-list";
  container.appendChild(list);

  cart.forEach(item => {
    const row = document.createElement("div");
    row.className = "cart-item";

    const info = document.createElement("div");
    info.className = "cart-item__info";
    info.textContent = `${item.title} — R$ ${item.price.toFixed(2)}`;

    const controls = document.createElement("div");
    controls.className = "cart-item__controls";

    const minus = document.createElement("button");
    minus.className = "cart-item__qty-btn";
    minus.textContent = "-";
    minus.onclick = () => {
      changeQuantity(item.id, -1);
      CartPage(root);
    };

    const qty = document.createElement("span");
    qty.className = "cart-item__qty";
    qty.textContent = item.qty;

    const plus = document.createElement("button");
    plus.className = "cart-item__qty-btn";
    plus.textContent = "+";
    plus.onclick = () => {
      changeQuantity(item.id, 1);
      CartPage(root);
    };

    const del = document.createElement("button");
    del.className = "cart-item__remove";
    del.textContent = "Remover";
    del.onclick = () => {
      removeItem(item.id);
      CartPage(root);
    };

    controls.append(minus, qty, plus, del);
    row.append(info, controls);
    list.appendChild(row);
  });

  // total
  const total = document.createElement("h2");
  total.className = "cart-total";
  total.textContent = "Total: R$ " + cartTotal().toFixed(2);
  container.appendChild(total);

  // botão finalizar compra
  const btn = document.createElement("button");
  btn.className = "btn btn-primary btn-full";
  btn.textContent = "Finalizar Compra";
  btn.onclick = () => (window.location.hash = "#/checkout");

  container.appendChild(btn);
}
