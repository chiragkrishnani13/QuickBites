import { Component, OnInit } from '@angular/core';
import { CartService } from '../services/cart.service';
import { AdminService } from 'src/app/admin/services/admin.service';

@Component({
  selector: 'app-cart',
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.css']
})
export class CartComponent implements OnInit {
  cartItems: any[] = [];
  total: number = 0;
  isHappyHourNow: boolean = false;

  constructor(
    private cartService: CartService,
    public adminService: AdminService
  ) {}

  ngOnInit() {
    this.isHappyHourNow = this.adminService.isHappyHourActive();
    this.loadCart();
  }

  loadCart() {
    this.cartItems = this.cartService.getCart();
    this.calculateTotal();
  }

  increaseQuantity(item: any) {
    const product = this.adminService.products.find(p => p.id === item.id);
    if (product && item.quantity < product.stock) {
      this.cartService.updateQuantity(item, item.quantity + 1);
      this.loadCart();
    } else {
      alert('⚠ Not enough stock!');
    }
  }

  decreaseQuantity(item: any) {
    this.cartService.updateQuantity(item, item.quantity - 1);
    this.loadCart();
  }

  calculateTotal() {
    if (this.isHappyHourNow) {
      this.total = this.cartItems.reduce((sum, item) => {
        const discountedPrice = item.price - (item.price * this.adminService.happyHour.discountPercent / 100);
        return sum + (discountedPrice * item.quantity);
      }, 0);
    } else {
      this.total = this.cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    }
  }

  checkout() {
    if (this.cartItems.length === 0) {
      alert('Your cart is empty!');
      return;
    }

    this.cartItems.forEach(cartItem => {
      this.adminService.updateStock(cartItem.id, cartItem.quantity);
    });

    this.cartService.clearCart();
    this.loadCart();

    alert('✅ Order placed successfully! Stock updated.');
  }
}
