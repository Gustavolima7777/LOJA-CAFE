import { Header } from "../components/header.js";
import { getCart, clearCart, cartTotal } from "../cart.js";

export function Checkout(root) {
  // limpar página
  root.innerHTML = "";
  root.appendChild(Header());

  // título
  const title = document.createElement("h1");
  title.className = "page-title";
  title.textContent = "Finalização da Compra";
  root.appendChild(title);

  // container
  const container = document.createElement("div");
  container.className = "checkout-page";
  root.appendChild(container);

  const cart = getCart();

  // bloco de resumo
  const summary = document.createElement("div");
  summary.className = "checkout-summary";

  const summaryTitle = document.createElement("h3");
  summaryTitle.textContent = "Resumo do Pedido";
  summary.appendChild(summaryTitle);

  cart.forEach(item => {
    const p = document.createElement("p");
    p.textContent = `${item.title} x ${item.qty} — R$ ${(item.price * item.qty).toFixed(2)}`;
    summary.appendChild(p);
  });

  const total = document.createElement("h2");
  total.className = "cart-total";
  total.textContent = "Total: R$ " + cartTotal().toFixed(2);

  summary.appendChild(total);
  container.appendChild(summary);

  // formulário
  const form = document.createElement("form");
  form.className = "checkout-form";

  // campo endereço
  const fieldAddress = document.createElement("div");
  fieldAddress.className = "form-field";

  const labelAddress = document.createElement("label");
  labelAddress.className = "form-label";
  labelAddress.textContent = "Endereço de entrega";

  const inputAddress = document.createElement("input");
  inputAddress.className = "form-input";
  inputAddress.placeholder = "Digite o endereço";
  inputAddress.required = true;

  fieldAddress.append(labelAddress, inputAddress);

  // campo método de pagamento
  const fieldPayment = document.createElement("div");
  fieldPayment.className = "form-field";

  const labelPayment = document.createElement("label");
  labelPayment.className = "form-label";
  labelPayment.textContent = "Forma de pagamento";

  const selectPayment = document.createElement("select");
  selectPayment.className = "form-select";
  selectPayment.required = true;

  selectPayment.append(
    new Option("Selecione", ""),
    new Option("Cartão de Crédito", "cartao"),
    new Option("Boleto", "boleto"),
    new Option("PIX", "pix")
  );

  fieldPayment.append(labelPayment, selectPayment);

  // botão finalizar
  const btn = document.createElement("button");
  btn.className = "btn btn-primary btn-full";
  btn.textContent = "Finalizar Compra";

  // evento submit
  form.onsubmit = (e) => {
    e.preventDefault();

    alert("Compra finalizada com sucesso!");
    clearCart();
    window.location.hash = "#/";
  };

  // montar form
  form.append(fieldAddress, fieldPayment, btn);

  container.appendChild(form);
}
