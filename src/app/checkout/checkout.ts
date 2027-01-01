import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Subscription } from 'rxjs';

import { Cart, CartItem } from '../services/cart';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './checkout.html',
  styleUrl: './checkout.css'
})

export class CheckoutComponent implements OnInit, OnDestroy {

  cartItems: CartItem[] = [];

  private subscription!: Subscription;

  constructor(private cartService: Cart) {}

  customer = {
    name: '',
    phone: '',
    email: '',
    city: '',
    address: '',
    notes: ''
  };

  paymentMethod = 'cod';
  deliveryCharges = 200;

  ngOnInit(): void {

    this.subscription = this.cartService.cartItems$.subscribe(items => {
      this.cartItems = items;
    });

  }

  ngOnDestroy(): void {
    this.subscription?.unsubscribe();
  }

  get cartCount(): number {
    return this.cartItems.reduce(
      (total, item) => total + item.quantity, 0
    );
  }

  get subtotal(): number {
    return this.cartItems.reduce(
      (total, item) => total + item.price * item.quantity, 0
    );
  }

  get grandTotal(): number {
    return this.subtotal +
      (this.cartItems.length ? this.deliveryCharges : 0);
  }

  placeOrder(form: NgForm): void {

    if (form.invalid || !this.cartItems.length) {
      form.control.markAllAsTouched();
      return;
    }

    const order = {
      customer: { ...this.customer },
      items: [...this.cartItems],
      paymentMethod: this.paymentMethod,
      subtotal: this.subtotal,
      deliveryCharges: this.deliveryCharges,
      total: this.grandTotal
    };

    console.log('Order:', order);

    alert('Your order has been placed successfully!');

    this.cartService.clearCart();

  }

}
