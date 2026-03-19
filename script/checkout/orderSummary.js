import {cart,removeCart , updateDeliveryOption} from '../../data/cart.js';
import {products,getProduct} from '../../data/products.js';
import {formatCurrency} from '../utils/money.js';
import dayjs from 'https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js';
import { renderPaymentSummary } from './paymentSummary.js';
import {deliveryOptions,getDeliveryOption} from '../../data/deliveryOptions.js';
import {updateCheckoutHeader } from '../checkout.js';
import { updateQuantity } from '../../data/cart.js';

export function renderOrderSummary()
{
    let cartSummartHTML ='';

  cart.forEach((CartItem)=>{
      const productId = CartItem.productId;

      const matchingProduct = getProduct(productId);
      

      const deliveryOptionId = CartItem.deliveryOptionId;

      const deliveryOption =getDeliveryOption(deliveryOptionId);
      
      const today = dayjs();
      const deliveryDate = today.add(deliveryOption.deliveryDays,'days');
      const dataString = deliveryDate.format('dddd, MMMM D');
      
      
      
      cartSummartHTML +=
      `
      <div class="cart-item-container 
      js_cart_item_containeer-${matchingProduct.id}">
              <div class="delivery-date">
                Delivery date: ${dataString}
              </div>

              <div class="cart-item-details-grid">
                <img class="product-image"
                  src="${matchingProduct.image}">

                <div class="cart-item-details">
                  <div class="product-name">
                    ${matchingProduct.name}
                  </div>
                  <div class="product-price">
                    ₹${formatCurrency(matchingProduct.priceCents)}
                  </div>
                  <div class="product-quantity">
                    <span>
                      Quantity: <span class="quantity-label">${CartItem.quantity}</span>
                    </span>
                    <span class="update-quantity-link link-primary js-update-link" data-product-id="${matchingProduct.id}">
                      Update
                    </span>
                    <input type="number" min="1" value="${CartItem.quantity}" 
                        class="quantity-input js-quantity-input-${matchingProduct.id}" 
                        style="display:none; width:50px;">

                    <span class="delete-quantity-link link-primary js_delete_link" data-product-id="${matchingProduct.id}">
                      Delete
                    </span>
                  </div>
                </div>

                <div class="delivery-options">
                  <div class="delivery-options-title">
                    Choose a delivery option:
                  </div>
                  ${deliveryOptionsHTML(matchingProduct,CartItem)}
                </div>
              </div>
            </div>
      
      `;

     
      
  });

  function deliveryOptionsHTML(matchingProduct,CartItem)
  { 
    let html ="";
    deliveryOptions.forEach((deliveryOption)=>{
      const today = dayjs();
      const deliveryDate = today.add(deliveryOption.deliveryDays,'days');
      const dataString = deliveryDate.format('dddd, MMMM D');
      const priceString = deliveryOption.priceCents ===0?'Free':`₹${formatCurrency(deliveryOption.priceCents)} - `;
      const isChecked = deliveryOption.id === CartItem.deliveryOptionId; 
      
      html+=

    `
      <div class="delivery-option js-delivery-option" data-product-id="${matchingProduct.id}" data-delivery-option-id="${deliveryOption.id}">
        <input type="radio"
        ${isChecked ? 'checked': ''}
          class="delivery-option-input"
          name="delivery-option-${matchingProduct.id}">
      <div>
      <div class="delivery-option-date">
        ${dataString}
      </div>
      <div class="delivery-option-price">
        ${priceString}  Shipping
          </div>
        </div>
        </div>
    ` 

    });

    return html;

  }
  document.querySelector('.js_order_summary').innerHTML=cartSummartHTML;

  
document.querySelectorAll('.js-update-link')
  .forEach((link) => {
    link.addEventListener('click', () => {
      const productId = link.dataset.productId;

      const input = document.querySelector(
        `.js-quantity-input-${productId}`
      );

      input.style.display = 'inline-block';
      input.focus();
    });
  });



document.querySelectorAll('[class*="js-quantity-input-"]')
  .forEach((input) => {
    input.addEventListener('keydown', (event) => {
      if (event.key === 'Enter') {
        const className = [...input.classList]
          .find(c => c.includes('js-quantity-input-'));

        const productId = className.replace('js-quantity-input-', '');
        const newQuantity = Number(input.value);

        if (newQuantity > 0) {
          updateQuantity(productId, newQuantity);

          renderOrderSummary();
          renderPaymentSummary();
          updateCheckoutHeader();
        }
      }
    });
  });

  document.querySelectorAll('.js_delete_link')
  .forEach((link) =>{
    link.addEventListener('click',() =>
    {
      const productId=link.dataset.productId;
      removeCart(productId);
      renderOrderSummary();
      renderPaymentSummary();
      updateCheckoutHeader();
    });
  });

  document.querySelectorAll('.js-delivery-option').forEach((element)=>{

    element.addEventListener('click',() =>{
      const {productId,deliveryOptionId}= element.dataset;
      updateDeliveryOption(productId,deliveryOptionId);
      renderOrderSummary();
      renderPaymentSummary();
      updateCheckoutHeader();
    });
  });

}



