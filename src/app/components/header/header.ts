import { Component } from '@angular/core';
import { PrimaryButton } from '../primary-button/primary-button';

@Component({
  selector: 'app-header',
  imports: [PrimaryButton],
  template: `
    <div class="bg-slate-200 p-4 shadow-md flex justify-between items-center">
      <span class="text-xl">My Store</span>
      <app-primary-button label="Cart" (btnClicked)="handleCartclick()" />
    </div>
  `,
  styles: ``,
})
export class Header {
  handleCartclick() {
    console.log('clicked');
  }
}
