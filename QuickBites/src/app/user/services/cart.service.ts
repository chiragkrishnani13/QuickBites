import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class CartService {
   cart: any[] = [];

  constructor() {
    this.loadCart();
  }

  addToCart(product: any) {
    let existing = this.cart.find(item => item.id === product.id);
    if (existing) {
      existing.quantity = 1;
    } else {
      this.cart.push({ ...product, quantity: 1 });
    }
    this.saveCart();
  }

  updateQuantity(product: any, quantity: number) {
    let item = this.cart.find(p => p.id === product.id);
    if (item) {
      if (quantity <= 0) {
        this.cart = this.cart.filter(p => p.id !== product.id);
      } else {
        item.quantity = quantity;
      }
      this.saveCart();
    }
  }

  getQuantity(id: number) {
    let item = this.cart.find(p => p.id === id);
    return item ? item.quantity : 0;
  }

  private saveCart() {
    localStorage.setItem('cart', JSON.stringify(this.cart));
  }

  private loadCart() {
    this.cart = JSON.parse(localStorage.getItem('cart') ?? '[]');
  }
  getCart() {
  return this.cart;
}
clearCart(){
  this.cart = [];
  localStorage.removeItem('cart');
}
}
