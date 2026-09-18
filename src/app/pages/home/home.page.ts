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
  async navigateTo(path: string): Promise<void> {
    console.log(`Intentando navegar a: ${path}`);
    
    try {
      // Verificar autenticación primero
      if (!this.authService.isLoggedIn()) {
        await this.mostrarToast('Sesión expirada, redirigiendo al login', 'warning');
        this.router.navigate(['/login'], { replaceUrl: true });
        return;
      }

      // Intentar navegación
      const navigationResult = await this.router.navigate([path]);
      console.log(`Resultado de la navegación a ${path}:`, navigationResult);
      
      if (navigationResult) {
        console.log(`Navegación exitosa a: ${path}`);
      } else {
        console.warn(`Navegación a ${path} falló (navigationResult: false)`);
        await this.mostrarToast(`No se pudo acceder a ${path}`, 'warning');
      }
    } catch (error) {
      console.error(`Error navegando a ${path}:`, error);
      await this.mostrarToast(`Error al acceder a ${path}`, 'danger');
    }
  }

  // Cierra sesión y redirige a login
  async salir(): Promise<void> {
    try {
      await this.authService.logout();
      this.router.navigate(['/login'], { replaceUrl: true })
        .then(success => {
          if (!success) {
            console.warn('Navigate falló, usando navigateByUrl');
            this.router.navigateByUrl('/login');
          }
        })
        .catch(err => {
          console.error('Error al navegar a login:', err);
          this.router.navigateByUrl('/login');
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
      duration: 3000,
      color,
      position: 'top'
    });
    await toast.present();
  }
}