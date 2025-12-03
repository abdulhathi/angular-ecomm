import { Component, inject } from '@angular/core';
import { PrimaryButton } from '../primary-button/primary-button';
import { Cart } from '../../services/cart';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-header',
  imports: [PrimaryButton, RouterLink],
  template: `
    <div class="bg-slate-200 p-4 shadow-md flex justify-between items-center">
      <button class="text-xl" routerLink="/">My Store</button>
      <app-primary-button [label]="'Cart (' + cart.cart().length + ')'" routerLink="/cart" />
    </div>
  `,
  styles: ``,
})
export class Header {
  cart = inject(Cart);
}
