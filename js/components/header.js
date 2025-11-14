import { cartCount } from "../cart.js";

export function Header() {
  const nav = document.createElement("nav");
  nav.className = "app-header";

  const title = document.createElement("h2");
  title.className = "app-header__title";
  title.innerHTML = `<span>☕</span> Loja de Café De GuGu`;
  title.onclick = () => (window.location.hash = "#/");

  const cartBtn = document.createElement("button");
  cartBtn.className = "app-header__cart-btn";
  cartBtn.onclick = () => (window.location.hash = "#/cart");

  const countBadge = document.createElement("span");
  countBadge.className = "app-header__cart-count";
  countBadge.textContent = cartCount();

  cartBtn.textContent = "Carrinho ";
  cartBtn.appendChild(countBadge);

  nav.append(title, cartBtn);

  return nav;
}
