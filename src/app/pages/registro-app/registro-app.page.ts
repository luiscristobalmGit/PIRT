import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { ToastController } from '@ionic/angular';

@Component({
  selector: 'app-registro-app',
  templateUrl: './registro-app.page.html',
  styleUrls: ['./registro-app.page.scss'],
  standalone: false
})
export class RegistroAppPage implements OnInit {
  formatoForm!: FormGroup;
  showDatePicker = false;
  showTimePicker = false;

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private authService: AuthService,
    private toastController: ToastController
  ) {
    console.log('RegistroAppPage - Constructor ejecutado');
    
    if (!this.authService.isLoggedIn()) {
      console.warn('Usuario no autenticado, redirigiendo a login');
      this.router.navigate(['/login']);
      return;
    }
  }

  ngOnInit(): void {
    console.log('RegistroAppPage - ngOnInit ejecutado');
    this.initializeForm();
  }

  private initializeForm(): void {
    this.formatoForm = this.fb.group({
      fecha: ['', Validators.required],
      hora: ['', Validators.required],
      estatus: ['', Validators.required],
      nombreProyecto: ['', Validators.required],
      areaSolicitante: ['', Validators.required],
      responsable: ['', Validators.required],
      justificacion: ['', Validators.required],
      entorno: ['', Validators.required],
      tamanoArchivosGB: [''],
      lenguajeProgramacion: [''],
      plataformaFrontend: [''],
      plataformaBackend: [''],
      migraVersionPlataformaActual: [''],
      migraNuevaTecnologiaSoftware: [''], 
      migraNuevaTecnologiaHardware: [''],
      especificarSoftware: [''],
      especificarHardware: [''],
      bdManejador: ['', Validators.required],
      bdVersion: [''],
      bdMigrarVersionReciente: [''],
      bdNombre: [''],
      bdTamanoInicial: [''],
      bdUsuariosConcurrentes: [''],
      bdTamanoActual: [''],
      bdCrecimiento12Meses: [''],
      bdCriticidad: [''],
      bdTipo: [''],
      bdRespaldo: [''],
      bdDuracionRespaldo: ['']
    });
  }

  openDatePicker(): void {
    this.showDatePicker = true;
  }

  updateDate(event: any): void {
    const selectedDate = event?.detail?.value;
    if (selectedDate) {
      this.formatoForm.patchValue({ fecha: selectedDate });
    }
    this.showDatePicker = false;
  }

  cancelDatePicker(): void {
    this.showDatePicker = false;
  }

  openTimePicker(): void {
    this.showTimePicker = true;
  }

  updateTime(event: any): void {
    const selectedTime = event?.detail?.value;
    if (selectedTime) {
      this.formatoForm.patchValue({ hora: selectedTime });
    }
    this.showTimePicker = false;
  }

  cancelTimePicker(): void {
    this.showTimePicker = false;
  }

  async onSubmit(): Promise<void> {
    if (this.formatoForm.valid) {
      try {
        console.log('Datos del formulario:', this.formatoForm.value);
        await this.mostrarToast('Registro guardado exitosamente', 'success');
        this.router.navigate(['/home']);
      } catch (error) {
        console.error('Error al guardar:', error);
        await this.mostrarToast('Error al guardar el registro', 'danger');
      }
    } else {
      console.warn('El formulario no es válido');
      this.markAllAsTouched();
      await this.mostrarToast('Por favor complete todos los campos requeridos', 'warning');
    }
  }

  private markAllAsTouched(): void {
    Object.values(this.formatoForm.controls).forEach(control => {
      control.markAsTouched();
    });
  }

  private async mostrarToast(
    mensaje: string,
    color: 'primary' | 'success' | 'warning' | 'danger' = 'primary'
  ): Promise<void> {
    const toast = await this.toastController.create({
      message: mensaje,
      duration: 3000,
      position: 'top',
      color: color,
      buttons: [
        {
          text: 'OK',
          role: 'cancel',
          handler: () => {
            toast.dismiss();
          }
        }
      ]
    });
    await toast.present();
  }

  onReset(): void {
    this.formatoForm.reset();
    this.markAllAsTouched();
  }
}