import { Injectable, Inject  } from '@angular/core';
import { ToastController } from '@ionic/angular';

@Injectable({
  providedIn: 'root'
})
export class ToastService {
  constructor(@Inject(ToastController) private toastController: ToastController) {}

  async presentToast(
    message: string,
    duration: number = 3000,
    position: 'top' | 'bottom' | 'middle' = 'bottom',
    color?: string
  ): Promise<void> {
    const toast = await this.toastController.create({
      message,
      duration,
      position,
      color,
      buttons: [{ text: 'OK', role: 'cancel' }]
    });
    await toast.present();
  }

  async presentErrorToast(message: string): Promise<void> {
    await this.presentToast(message, 3000, 'bottom', 'danger');
  }

  async presentSuccessToast(message: string): Promise<void> {
    await this.presentToast(message, 3000, 'bottom', 'success');
  }

  async presentWarningToast(message: string): Promise<void> {
    await this.presentToast(message, 3000, 'bottom', 'warning');
  }

  async showError(message: string): Promise<void> {
    return this.presentErrorToast(message);
  }
}
