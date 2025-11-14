import { addToCart } from "../cart.js";

export function CoffeeCard(cafe, root) {
  const card = document.createElement("div");
  card.className = "coffee-card";

  const img = document.createElement("img");
  img.className = "coffee-card__image";
  img.src = cafe.image;
  img.alt = cafe.title;

  const title = document.createElement("h3");
  title.className = "coffee-card__title";
  title.textContent = cafe.title;

  const desc = document.createElement("p");
  desc.className = "coffee-card__description";
  desc.textContent = cafe.description;

  const ing = document.createElement("p");
  ing.className = "coffee-card__ingredients";
  ing.textContent = "Ingredientes: " + cafe.ingredients.join(", ");

  const price = document.createElement("p");
  price.className = "coffee-card__price";
  price.textContent = `R$ ${cafe.price.toFixed(2)}`;

  const btn = document.createElement("button");
  btn.className = "btn btn-primary btn-full";
  btn.textContent = "Adicionar ao Carrinho";
  btn.onclick = () => {
    addToCart(cafe);
    window.location.hash = "#/";
  };

  card.append(img, title, desc, ing, price, btn);
  return card;
}
