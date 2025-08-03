import { Component, OnInit } from '@angular/core';
import { AdminService } from 'src/app/admin/services/admin.service';
import { AuthService } from 'src/app/auth/services/auth.service';
import { CartService } from 'src/app/user/services/cart.service';
import { SearchService } from '../search.service';

@Component({
  selector: 'app-homepage',
  templateUrl: './homepage.component.html',
  styleUrls: ['./homepage.component.css']
})
export class HomepageComponent implements OnInit {
  products: any[] = [];
  filteredProducts:any [ ] = []
  isLoggedInAdmin!: boolean;

  constructor(
    private adminService: AdminService,
    private authService: AuthService,
    private cartService: CartService,
    private searchService: SearchService
  ) {}

  ngOnInit() {
    // Set product quantities from cart on load
    this.products = this.adminService.products.map(p => ({
      ...p,
      quantity: this.cartService.getQuantity(p.id)
    }));
    this.isLoggedInAdmin = this.authService.isLoggedInAdmin;
    this.products = this.adminService.products;
    this.filteredProducts = this.products;

    this.searchService.searchTerm$.subscribe(term => {
      this.filteredProducts = this.products.filter(p =>
        p.name.toLowerCase().includes(term.toLowerCase()) ||
        p.category.toLowerCase().includes(term.toLowerCase())
      );
    });

  }

  addToCart(product: any) {
    this.cartService.addToCart(product);
    product.quantity = this.cartService.getQuantity(product.id);
  }

  increaseQuantity(product: any) {
    const newQty = this.cartService.getQuantity(product.id) + 1;
    this.cartService.updateQuantity(product, newQty);
    product.quantity = newQty;
  }

  decreaseQuantity(product: any) {
    const newQty = this.cartService.getQuantity(product.id) - 1;
    this.cartService.updateQuantity(product, newQty);
    product.quantity = this.cartService.getQuantity(product.id); // This will be 0 if removed
  }

  getQuantity(product: any) {
    return this.cartService.getQuantity(product.id);
  }
  
}
