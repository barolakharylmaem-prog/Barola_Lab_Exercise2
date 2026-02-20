import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Cart as CartService, CartItem } from '../services/cart';
import { ModalService } from '../services/modal';

@Component({
  selector: 'app-cart',
  imports: [CommonModule],
  templateUrl: './cart.html',
  styleUrl: './cart.css',
})
export class Cart {
  constructor(
    public cartService: CartService,
    private modalService: ModalService
  ) {}

  get cartItems() {
    return this.cartService.getItems();
  }

  imageUrl(filename: string): string {
    return '/Images/' + encodeURIComponent(filename);
  }

  removeItem(productName: string) {
    this.modalService.confirm({
      title: 'Remove Item',
      message: `Are you sure you want to remove "${productName}" from your cart?`,
      type: 'warning',
      onConfirm: () => {
        this.cartService.removeItem(productName);
      },
    });
  }

  updateQuantity(productName: string, quantity: number) {
    this.cartService.updateQuantity(productName, quantity);
  }

  getTotalPrice(): number {
    return this.cartService.getTotalPrice();
  }

  clearCart() {
    this.modalService.confirm({
      title: 'Clear Cart',
      message: 'Are you sure you want to clear your cart? This action cannot be undone.',
      type: 'warning',
      onConfirm: () => {
        this.cartService.clearCart();
        this.modalService.show({
          title: 'Cart Cleared',
          message: 'Your cart has been cleared successfully.',
          type: 'info',
          showCancel: false,
        });
      },
    });
  }

  checkout(): void {
    const items = this.cartItems();
    
    if (items.length === 0) {
      this.modalService.show({
        title: 'Empty Cart',
        message: 'Your cart is empty. Please add items before checkout.',
        type: 'warning',
        showCancel: false,
      });
      return;
    }

    // Create order summary
    const totalPrice = this.getTotalPrice();
    const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
    
    let orderSummary = '=== ORDER SUMMARY ===\n\n';
    orderSummary += 'Items:\n';
    items.forEach(item => {
      orderSummary += `• ${item.name} x${item.quantity} - ₱${item.price * item.quantity}\n`;
    });
    orderSummary += `\nTotal Items: ${totalItems}\n`;
    orderSummary += `Total Price: ₱${totalPrice}\n\n`;
    orderSummary += 'Thank you for your purchase!';

    // Show order summary and confirm
    this.modalService.confirm({
      title: 'Checkout',
      message: orderSummary,
      type: 'info',
      onConfirm: () => {
        // Process checkout
        this.cartService.clearCart();
        // Show success message after a short delay
        setTimeout(() => {
          this.modalService.show({
            title: 'Order Placed Successfully!',
            message: 'Your order has been confirmed. Thank you for shopping with us!',
            type: 'success',
            showCancel: false,
          });
        }, 400);
      },
    });
  }
}
