import { Component, inject, input } from '@angular/core';
import { Product } from '../../../models/product.model';
import { PrimaryButton } from '../../../components/primary-button/primary-button';
import { Cart } from '../../../services/cart';

@Component({
  selector: 'app-cart-item',
  imports: [PrimaryButton],
  template: `
    <div class="flex flex-row gap-4 items-center">
      <img [src]="product().image" alt="" class="w-[200px] h-[100px] object-contain" />
      <span>{{ product().title }}</span>
      <span>{{ quantity() }}</span>
      <span>{{ product().price }}</span>
      <app-primary-button label="Delete" (click)="cart.removeFromCart(product())" />
    </div>
  `,
  styles: ``,
})
export class CartItem {
  cart = inject(Cart);
  product = input.required<Product>();
  quantity = input.required<number>();
}
