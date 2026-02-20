import { Injectable, signal } from '@angular/core';

export interface ModalData {
  title: string;
  message: string;
  type?: 'success' | 'info' | 'warning' | 'error';
  showCancel?: boolean;
  onConfirm?: () => void;
  onCancel?: () => void;
}

@Injectable({
  providedIn: 'root',
})
export class ModalService {
  private modalData = signal<ModalData | null>(null);
  private isVisible = signal(false);

  getModalData() {
    return this.modalData.asReadonly();
  }

  getIsVisible() {
    return this.isVisible.asReadonly();
  }

  show(data: ModalData) {
    this.modalData.set(data);
    this.isVisible.set(true);
  }

  hide() {
    this.isVisible.set(false);
    setTimeout(() => {
      this.modalData.set(null);
    }, 300); // Wait for animation to complete
  }

  confirm(data: Omit<ModalData, 'showCancel'> & { showCancel?: boolean }) {
    return new Promise<boolean>((resolve) => {
      this.show({
        ...data,
        showCancel: data.showCancel ?? true,
        onConfirm: () => {
          resolve(true);
          // Callback will be handled by modal component
          if (data.onConfirm) {
            data.onConfirm();
          }
        },
        onCancel: () => {
          this.hide();
          if (data.onCancel) {
            data.onCancel();
          }
          resolve(false);
        },
      });
    });
  }
}
