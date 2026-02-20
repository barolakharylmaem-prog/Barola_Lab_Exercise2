import { Injectable, signal } from '@angular/core';

export interface CartItem {
  name: string;
  price: number;
  image: string;
  quantity: number;
}

@Injectable({
  providedIn: 'root',
})
export class Cart {
  private cartItems = signal<CartItem[]>([]);

  getItems() {
    return this.cartItems.asReadonly();
  }

  addItem(product: { name: string; price: number; image: string }) {
    const currentItems = this.cartItems();
    const existingItem = currentItems.find(item => item.name === product.name);

    if (existingItem) {
      // Increase quantity if item already exists
      this.cartItems.set(
        currentItems.map(item =>
          item.name === product.name
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
    } else {
      // Add new item
      this.cartItems.set([...currentItems, { ...product, quantity: 1 }]);
    }
  }

  removeItem(productName: string) {
    this.cartItems.set(
      this.cartItems().filter(item => item.name !== productName)
    );
  }

  updateQuantity(productName: string, quantity: number) {
    if (quantity <= 0) {
      this.removeItem(productName);
      return;
    }
    this.cartItems.set(
      this.cartItems().map(item =>
        item.name === productName ? { ...item, quantity } : item
      )
    );
  }

  getTotalPrice(): number {
    return this.cartItems().reduce(
      (total, item) => total + item.price * item.quantity,
      0
    );
  }

  getItemCount(): number {
    return this.cartItems().reduce((total, item) => total + item.quantity, 0);
  }

  clearCart() {
    this.cartItems.set([]);
  }
}
