import { Component, inject } from '@angular/core';
import { Cart } from '../../services/cart';
import { CartItem } from './cart-item/cart-item';

@Component({
  selector: 'app-cart-items',
  imports: [CartItem],
  template: `
    <div class="flex flex-col gap-5 p-5">
      @for (product of cart.cart(); track product.id) {
      <app-cart-item [product]="product" [quantity]="1" />
      }
    </div>
  `,
  styles: ``,
})
export class CartItems {
  cart = inject(Cart);
}
