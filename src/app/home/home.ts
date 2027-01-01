import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

import { Menu } from '../menu/menu';
import { Cart } from '../services/cart';

@Component({
  selector: 'app-home',
  standalone: true,

  imports: [
    CommonModule,
    RouterLink,
    Menu
  ],

  templateUrl: './home.html',
  styleUrl: './home.css'
})

export class Home {

  constructor(public cartService: Cart) {}

}