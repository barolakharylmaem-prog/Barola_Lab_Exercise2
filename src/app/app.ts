import { Component, signal, computed, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { Products } from './products/products';
import { Cart as CartComponent } from './cart/cart';
import { Cart as CartService } from './services/cart';
import { Modal } from './modal/modal';

@Component({
  selector: 'app-root',
  imports: [CommonModule, RouterOutlet, Products, CartComponent, Modal],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal("Kharyl's Merch Shop");
  protected showCart = signal(false);
  protected cartItemCount = computed(() => this.cartService.getItemCount());

  constructor(protected cartService: CartService) {}

  protected imageUrl(filename: string): string {
    return '/Images/' + encodeURIComponent(filename);
  }

  protected toggleCart() {
    this.showCart.set(!this.showCart());
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent) {
    const target = event.target as HTMLElement;
    const cartDropdown = target.closest('.cart-dropdown');
    const cartLink = target.closest('.cart-link');
    
    if (!cartDropdown && !cartLink && this.showCart()) {
      this.showCart.set(false);
    }
  }
}
