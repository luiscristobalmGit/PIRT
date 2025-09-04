import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-configuracion',
  templateUrl: './configuracion.page.html',
  styleUrls: ['./configuracion.page.scss'],
  standalone: false
})
export class ConfiguracionPage implements OnInit {
  config = {
    notificaciones: true,
    modoOscuro: false,
    idioma: 'es'
  };

  constructor() { }

  ngOnInit() {
    this.cargarConfiguracion();
  }

  cargarConfiguracion() {
    const configGuardadaStr = localStorage.getItem('configuracion');
    if (configGuardadaStr) {
      try {
        this.config = JSON.parse(configGuardadaStr);
        // Aplicar modo oscuro si estaba activo
        document.body.classList.toggle('dark', this.config.modoOscuro);
      } catch (error) {
        console.error('Error al parsear configuración guardada:', error);
      }
    }
  }

  guardarConfiguracion() {
    try {
      localStorage.setItem('configuracion', JSON.stringify(this.config));
      console.log('Configuración guardada:', this.config);
      // Aquí puedes agregar lógica adicional como mostrar un toast
    } catch (error) {
      console.error('Error al guardar configuración:', error);
    }
  }

  cambiarModoOscuro() {
    document.body.classList.toggle('dark', this.config.modoOscuro);
    this.guardarConfiguracion();
  }

  cambiarIdioma() {
    console.log('Idioma cambiado a:', this.config.idioma);
    this.guardarConfiguracion();
  }

  restablecerValores() {
    this.config = {
      notificaciones: true,
      modoOscuro: false,
      idioma: 'es'
    };
    localStorage.removeItem('configuracion');
    document.body.classList.remove('dark');
    console.log('Configuración restablecida a valores predeterminados');
  }
}
