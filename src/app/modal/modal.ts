import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ModalService } from '../services/modal';

@Component({
  selector: 'app-modal',
  imports: [CommonModule],
  templateUrl: './modal.html',
  styleUrl: './modal.css',
})
export class Modal {
  constructor(public modalService: ModalService) {}

  get modalData() {
    return this.modalService.getModalData();
  }

  get isVisible() {
    return this.modalService.getIsVisible();
  }

  close() {
    this.modalService.hide();
  }

  confirm() {
    const data = this.modalData();
    if (data?.onConfirm) {
      // Hide modal first, then call callback
      this.modalService.hide();
      // Use setTimeout to ensure modal closes before callback executes
      setTimeout(() => {
        data.onConfirm!();
      }, 100);
    } else {
      this.close();
    }
  }

  cancel() {
    const data = this.modalData();
    if (data?.onCancel) {
      data.onCancel();
    } else {
      this.close();
    }
  }

  onBackdropClick(event: MouseEvent) {
    if ((event.target as HTMLElement).classList.contains('modal-backdrop')) {
      this.close();
    }
  }

  formatMessage(message: string): string {
    if (!message) return '';
    
    // Format order summary with better styling
    if (message.includes('ORDER SUMMARY') || message.includes('Total Items') || message.includes('Total Price')) {
      let formatted = message
        .replace(/=== ORDER SUMMARY ===/g, '<div class="order-summary-header">ORDER SUMMARY</div>')
        .replace(/Items:/g, '<div class="order-items-label">Items:</div>')
        .replace(/•\s*([^\n]+)\s*-\s*₱(\d+)/g, '<div class="order-item"><span class="item-name">$1</span><span class="item-price">₱$2</span></div>')
        .replace(/Total Items:\s*(\d+)/g, '<div class="order-total-row"><span class="total-label">Total Items:</span><span class="total-value">$1</span></div>')
        .replace(/Total Price:\s*₱(\d+)/g, '<div class="order-total-row order-total-price"><span class="total-label">Total Price:</span><span class="total-value">₱$1</span></div>')
        .replace(/Thank you for your purchase!/g, '<div class="thank-you-message">Thank you for your purchase! 🎉</div>');
      
      return formatted;
    }
    
    // Regular message formatting
    return message.replace(/\n/g, '<br>');
  }
}
