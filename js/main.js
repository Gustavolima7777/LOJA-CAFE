import { Home } from './pages/home.js';
import { CartPage } from './pages/cartPage.js';
import { Checkout } from './pages/checkout.js';

const root = document.getElementById('root');

function router() {
  const hash = window.location.hash || '#/';
  if (hash === '#/' || hash === '') return Home(root);
  if (hash.startsWith('#/cart')) return CartPage(root);
  if (hash.startsWith('#/checkout')) return Checkout(root);
}
window.addEventListener('hashchange', router);
window.addEventListener('DOMContentLoaded', router);