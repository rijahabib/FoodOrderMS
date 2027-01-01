
import { Routes } from '@angular/router';

import { Home } from './home/home';

import { CheckoutComponent } from './checkout/checkout';

export const routes: Routes = [

  {
    path: '',
    component: Home
  },

  {
    path: 'checkout',
    component: CheckoutComponent
  }

];
