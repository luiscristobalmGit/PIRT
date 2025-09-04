import { Component, OnInit } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { BitacoraService } from '../../services/bitacora.service';
import { ToastController } from '@ionic/angular';
import { BitacoraItem, CorreoUsuario, RolUsuario } from '../../models/bitacora.model';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-bitacora',
  templateUrl: './bitacora.page.html',
  styleUrls: ['./bitacora.page.scss'],
  standalone: false,
})
export class BitacoraPage implements OnInit {
  bitacoraData: BitacoraItem[] = [];
  isLoading = true;
  errorMessage = '';

  constructor(
    private bitacoraService: BitacoraService,
    private toastController: ToastController,
    private datePipe: DatePipe
  ) {}

  ngOnInit(): void {
    this.cargarBitacora();
  }

  async cargarBitacora(): Promise<void> {
    this.isLoading = true;
    this.errorMessage = '';

    try {
      const response = await firstValueFrom(
        this.bitacoraService.getBitacora(1, 1000, {})
      );

      console.log('Respuesta de bitácora:', response);

      // 🔹 Detectamos si viene en .data o es array directo
      let registros: any[] = [];
      if (Array.isArray(response)) {
        registros = response;
      } else if (response?.data && Array.isArray(response.data)) {
        registros = response.data;
      } else if (response && typeof response === 'object') {
        registros = [response]; // caso cuando manda un solo objeto
      }

      // 🔹 Parseamos correos si vienen como string JSON en correoPrincipal
      registros = registros.map((item) => {
        let correos: CorreoUsuario[] = [];

        if (item.correosUsuario && Array.isArray(item.correosUsuario) && item.correosUsuario.length > 0) {
          correos = item.correosUsuario;
        } else if (item.correoPrincipal) {
          try {
            const parsed = JSON.parse(item.correoPrincipal);
            if (Array.isArray(parsed)) {
              correos = parsed;
            }
          } catch (error) {
            console.warn('Error al parsear correoPrincipal:', error);
            correos = [];
          }
        }

        return {
          ...item,
          correosUsuario: correos, // ✅ siempre asignamos aquí el arreglo de correos
        } as BitacoraItem;
      });

      // 🔹 Ordenamos por fecha de creación (más reciente primero)
      this.bitacoraData = registros.sort((a, b) => {
        const fechaA = a.fechaCreacion ? new Date(a.fechaCreacion).getTime() : 0;
        const fechaB = b.fechaCreacion ? new Date(b.fechaCreacion).getTime() : 0;
        return fechaB - fechaA;
      });

      console.log('Bitácora ordenada:', this.bitacoraData);

    } catch (error) {
      console.error('Error al cargar bitácora:', error);
      this.errorMessage = 'No se pudieron cargar los registros de la bitácora.';
      this.bitacoraData = [];
      this.mostrarToast(this.errorMessage, 'danger');
    } finally {
      this.isLoading = false;
    }
  }

  getNombreCompleto(item: BitacoraItem): string {
    return [item.usuarioNombre, item.usuarioPaterno, item.usuarioMaterno]
      .filter(Boolean)
      .join(' ');
  }

  getCorreos(item: BitacoraItem): CorreoUsuario[] {
    return Array.isArray(item?.correosUsuario) ? item.correosUsuario : [];
  }

  getRoles(item: BitacoraItem): RolUsuario[] {
    return Array.isArray(item?.rolesUsuario) ? item.rolesUsuario : [];
  }

  async mostrarToast(mensaje: string, color: string = 'danger'): Promise<void> {
    const toast = await this.toastController.create({
      message: mensaje,
      duration: 3000,
      position: 'top',
      color,
    });
    await toast.present();
  }

  formatFecha(fecha: string | Date | null | undefined): string {
    if (!fecha) return 'Sin fecha';
    return this.datePipe.transform(fecha, 'dd/MM/yyyy HH:mm') || '';
  }
}
