import { renderOrderSummary } from "./checkout/orderSummary.js";
import { renderPaymentSummary } from "./checkout/paymentSummary.js";
import { cart } from "../data/cart.js";

export function updateCheckoutHeader() {
  let totalItems = 0;

  cart.forEach(item => {
    totalItems += item.quantity;
  });

  document.querySelector('.js-checkout-items').innerHTML =
    `${totalItems} items`;
}

renderOrderSummary();
renderPaymentSummary();
updateCheckoutHeader();