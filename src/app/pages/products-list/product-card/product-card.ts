import { Component, inject, input } from '@angular/core';
import { Product } from '../../../models/product.model';
import { PrimaryButton } from '../../../components/primary-button/primary-button';
import { Cart } from '../../../services/cart';

@Component({
  selector: 'app-product-card',
  imports: [PrimaryButton],
  template: `
    <div class="shadow-md rounded bg-white p-5 flex flex-col h-full justify-between gap-2">
      <span class="text-sm self-end" [class]="product().stock ? 'text-green-600' : 'text-red-500'">
        @if (product().stock) {
        {{ product().stock }} left } @else { out of stock }
      </span>
      <img
        class="w-[200px] h-[100px] object-contain"
        [src]="product().image"
        [alt]="product().title"
      />
      <div class="flex flex-col gap-3">
        <span class="font-bold">{{ product().title }}</span>
        <span>{{ '$' + product().price }}</span>
      </div>
      <app-primary-button label="Add to Cart" (btnClicked)="handleAddToCart()" />
    </div>
  `,
  styles: ``,
})
export class ProductCard {
  cart = inject(Cart);
  handleAddToCart() {
    this.cart.addToCart(this.product());
  }
  product = input.required<Product>();
}
