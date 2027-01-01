
import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface CartItem {
  id: number;
  title: string;
  price: number;
  image: string;
  description: string;
  quantity: number;
}

@Injectable({
  providedIn: 'root'
})

export class Cart {

  private cartItemsSubject = new BehaviorSubject<CartItem[]>(
    this.loadCart()
  );

  cartItems$ = this.cartItemsSubject.asObservable();

  get cartItems(): CartItem[] {
    return this.cartItemsSubject.value;
  }

  // LOAD CART
  private loadCart(): CartItem[] {
    try {
      return JSON.parse(localStorage.getItem('cartItems') || '[]');
    } catch {
      return [];
    }
  }

  // SAVE CART
  private saveCart(items: CartItem[]): void {
    localStorage.setItem('cartItems', JSON.stringify(items));
    this.cartItemsSubject.next(items);
  }

  // SIDEBAR
  private cartSidebarSubject = new BehaviorSubject<boolean>(false);

  cartSidebar$ = this.cartSidebarSubject.asObservable();

  openCart(): void {
    this.cartSidebarSubject.next(true);
  }

  closeCart(): void {
    this.cartSidebarSubject.next(false);
  }

  // ADD TO CART
  // ADD TO CART
addToCart(product: Omit<CartItem, 'quantity'>): void {

  const items = [...this.cartItems];

  const existingItem = items.find(
    item => item.id === product.id
  );

  if (existingItem) {

    existingItem.quantity++;

  } else {

    items.push({
      ...product,
      quantity: 1
    });

  }

  this.saveCart(items);
  this.openCart();

}

  // INCREASE
  increaseQuantity(id: number): void {

    const items = this.cartItems.map(item =>
      item.id === id
        ? { ...item, quantity: item.quantity + 1 }
        : item
    );

    this.saveCart(items);
  }

  // DECREASE
  decreaseQuantity(id: number): void {

    const items = this.cartItems
      .map(item =>
        item.id === id
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
      .filter(item => item.quantity > 0);

    this.saveCart(items);
  }

  // REMOVE
  removeItem(id: number): void {

    this.saveCart(
      this.cartItems.filter(item => item.id !== id)
    );

  }

  // TOTAL PRICE
  getTotalPrice(): number {
    return this.cartItems.reduce(
      (total, item) => total + item.price * item.quantity, 0
    );
  }

  // TOTAL QUANTITY
  getTotalItems(): number {
    return this.cartItems.reduce(
      (total, item) => total + item.quantity, 0
    );
  }

  // CLEAR CART
  clearCart(): void {
    this.saveCart([]);
  }

}