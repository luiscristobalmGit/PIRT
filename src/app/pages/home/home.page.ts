import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { ToastController } from '@ionic/angular';

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  standalone: false
})
export class HomePage implements OnInit {

  constructor(
    private router: Router,
    private authService: AuthService,
    private toastController: ToastController
  ) {}

  ngOnInit() {
    console.log('Usuario autenticado (observable):', this.authService.isLoggedIn());
    this.authService.isAuthenticated().subscribe(isAuth => {
      console.log('Usuario autenticado (observable):', isAuth);
    });
  }

  // Método de navegación seguro para todos los cards
  navigateTo(path: string): void {
    this.router.navigate([path])
      .then((success: boolean) => {
        if (!success) {
          console.warn(`Navegación a ${path} fallida, intentando con navigateByUrl`);
          this.router.navigateByUrl(path).catch(err => {
            console.error(`Error navegando a ${path}:`, err);
            this.mostrarToast(`Redirigiendo a ${path}`, 'warning');
            setTimeout(() => window.location.href = path, 1000);
          });
        }
      })
      .catch(err => {
        console.error('Error en navigate:', err);
        this.router.navigateByUrl(path).catch(() => {
          this.mostrarToast(`Redirigiendo a ${path}`, 'warning');
          setTimeout(() => window.location.href = path, 1000);
        });
      });
  }

  // Cierra sesión y redirige a login
  async salir(): Promise<void> {
    try {
      await this.authService.logout();
      this.router.navigate(['/login'], { replaceUrl: true, state: { clearHistory: true } })
        .catch(err => {
          console.error('Error al navegar a login:', err);
          this.mostrarToast('Redirigiendo a login', 'warning');
          setTimeout(() => window.location.href = '/login', 1000);
        });
    } catch (error) {
      console.error('Error al cerrar sesión:', error);
      this.mostrarToast('Error al cerrar sesión', 'danger');
    }
  }

  // Toast genérico
  private async mostrarToast(mensaje: string, color: string = 'primary'): Promise<void> {
    const toast = await this.toastController.create({
      message: mensaje,
      duration: 2000,
      color,
      position: 'top'
    });
    await toast.present();
  }
}
