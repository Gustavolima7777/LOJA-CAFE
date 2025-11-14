import { getCafes } from '../api.js';
import { Header } from "../components/header.js";
import { CoffeeCard } from "../components/coffeeCard.js";

export async function Home(root) {
  // limpa a raiz
  root.innerHTML = "";

  // adiciona o header
  root.appendChild(Header());

  // título da página
  const title = document.createElement("h1");
  title.textContent = "Cardápio";
  title.className = "page-title";
  root.appendChild(title);

  // container dos cards
  const container = document.createElement("div");
  container.className = "cards-grid";
  root.appendChild(container);

  // carrega cafés
  const cafes = await getCafes();

  // insere cards
  cafes.forEach(cafe => container.appendChild(CoffeeCard(cafe, root)));
}
