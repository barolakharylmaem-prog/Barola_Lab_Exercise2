import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Cart } from '../services/cart';
import { ModalService } from '../services/modal';

@Component({
  selector: 'app-products',
  imports: [CommonModule],
  templateUrl: './products.html',
  styleUrl: './products.css',
})
export class Products {
  private cartService = inject(Cart);
  private modalService = inject(ModalService);

  products = [
    { name: 'Classic Cotton T-Shirt', price: 499, available: true, image: 'Classic Cotton T-Shirt.jpg' },
    { name: 'Premium V-Neck T-Shirt', price: 599, available: true, image: 'Premium V-Neck T-Shirt.jpg' },
    { name: 'Long Sleeve T-Shirt', price: 699, available: false, image: 'Long Sleeve T-Shirt.jpg' },
    { name: 'Classic Pullover Hoodie', price: 1199, available: true, image: 'Classic Pullover Hoodie.jpg' },
    { name: 'Zip-Up Hoodie', price: 1399, available: true, image: 'Zip-Up Hoodie.jpg' },
    { name: 'Premium Fleece Hoodie', price: 1599, available: true, image: 'Premium Fleece Hoodie.jpg' },
  ];

  imageUrl(filename: string): string {
    return '/Images/' + encodeURIComponent(filename);
  }

  addToCart(product: any): void {
    if (!product.available) {
      this.modalService.show({
        title: 'Out of Stock',
        message: `${product.name} is currently out of stock. Please try again later.`,
        type: 'warning',
        showCancel: false,
      });
      return;
    }
    
    if (!this.cartService) {
      this.modalService.show({
        title: 'Error',
        message: 'Cart service is not available. Please refresh the page.',
        type: 'error',
        showCancel: false,
      });
      return;
    }

    this.cartService.addItem({
      name: product.name,
      price: product.price,
      image: product.image,
    });
    
    this.modalService.show({
      title: 'Added to Cart',
      message: `${product.name} has been successfully added to your cart!`,
      type: 'success',
      showCancel: false,
    });
  }
}
