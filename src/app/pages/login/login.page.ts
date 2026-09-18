import { Component, Inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastController } from '@ionic/angular';
import { AuthService } from '../../services/auth.service';
import { BitacoraService } from '../../services/bitacora.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: false
})
export class LoginPage {
  loginForm: FormGroup;
  isLoading = false;
  errorMessage = '';
  private intentosFallidos = 0;

  errorMessages = {
    required: 'Este campo es obligatorio',
    minlength: 'Longitud mínima no alcanzada',
    maxlength: 'Longitud máxima excedida',
    pattern: 'Caracteres no permitidos',
    invalidCredentials: 'Credenciales inválidas',
    serverError: 'Error del servidor',
    connectionError: 'No se pudo conectar al servidor',
    tooManyAttempts: 'Demasiados intentos fallidos. Por favor espere'
  };

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private bitacoraService: BitacoraService,
    private router: Router,
    @Inject(ToastController) private toastController: ToastController
  ) {
    this.loginForm = this.fb.group({
      cuenta: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(20), Validators.pattern('[a-zA-Z0-9]*')]],
      contrasena: ['', [Validators.required, Validators.minLength(4), Validators.maxLength(20)]]
    });
  }

  async onSubmit(): Promise<void> {
    // Este método se llama tanto al hacer clic en el botón como al presionar Enter
    if (this.loginForm.invalid || this.isLoading) {
      this.markFormAsTouched();
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';
    const { cuenta, contrasena } = this.loginForm.value;

    try {
      const response = await this.authService.login({ cuenta, contrasena });
      this.intentosFallidos = 0;
      console.log(`Login exitoso para cuenta: ${response.rol}`);

      // Registrar acción exitosa en bitácora (Logueo aprobado - IdAcciones: 1)
      await this.bitacoraService.registrarAccion({
        idUsuarios: response.idUsuario,
        cuenta: response.username,
        idAcciones: 1, // "Logueo aprobado"
        activo: 1
      });

      await this.router.navigate(['/home'], { replaceUrl: true });
    } catch (error: any) {
      // Registrar intento fallido en bitácora (Intento fallido guardado - IdAcciones: 3)
      try {
        // Obtener ID correcto usando el servicio real
        const usuario = await this.authService.obtenerUsuarioPorCuenta(cuenta);
        console.log(`Usuario para bitácora: Cuenta=${cuenta}, ID=${usuario.id}`);

        await this.bitacoraService.registrarAccion({
          idUsuarios: usuario.id,
          cuenta: cuenta,
          idAcciones: 3, // "Intento fallido guardado"
          activo: 1
        });
      } catch (bitacoraError) {
        console.error('Error al registrar intento fallido en bitácora:', bitacoraError);
      }

      this.handleLoginError(error);
    } finally {
      this.isLoading = false;
    }
  }

  private handleLoginError(error: any): void {
    this.intentosFallidos++;
    this.loginForm.get('contrasena')?.reset();

    if (error.status === 401) {
      this.errorMessage = this.errorMessages.invalidCredentials;
    } else if (error.status === 403) {
      this.errorMessage = 'Acceso denegado - verifique la URL del servidor';
    } else if (error.status === 0 || error.status === 504) {
      this.errorMessage = this.errorMessages.connectionError;
    } else {
      this.errorMessage = error?.message || this.errorMessages.serverError;
    }

    this.mostrarToast(this.errorMessage).catch(e => console.error('Error mostrando toast:', e));
  }

  private markFormAsTouched(): void {
    Object.values(this.loginForm.controls).forEach(control => {
      control.markAsTouched();
    });
  }

  private async mostrarToast(mensaje: string, color: string = 'danger'): Promise<void> {
    const toast = await this.toastController.create({
      message: mensaje,
      duration: 3000,
      position: 'top',
      color: color,
      buttons: [{ text: 'OK', role: 'cancel' }]
    });
    await toast.present();
  }
}