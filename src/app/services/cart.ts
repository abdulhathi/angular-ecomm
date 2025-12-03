import { Injectable, signal } from '@angular/core';
import { Product } from '../models/product.model';

@Injectable({
  providedIn: 'root',
})
export class Cart {
  cart = signal<Product[]>([]);

  addToCart(product: Product) {
    this.cart.set([...this.cart(), product]);
    console.log(this.cart());
  }
  removeFromCart(product: Product) {
    this.cart.set(this.cart().filter((item) => item.id !== product.id));
  }
}
