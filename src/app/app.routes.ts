import { Routes } from '@angular/router';
import { ProductsList } from './pages/products-list/products-list';
import { CartItems } from './pages/cart-items/cart-items';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    component: ProductsList,
  },
  {
    path: 'cart',
    component: CartItems,
  },
];
