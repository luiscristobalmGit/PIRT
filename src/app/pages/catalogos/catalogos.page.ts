import { Component, OnInit } from '@angular/core';
import { NavController } from '@ionic/angular';
import { CatalogosService, Catalogo } from '../../services/catalogos.service';

@Component({
  selector: 'app-catalogos',
  templateUrl: './catalogos.page.html',
  styleUrls: ['./catalogos.page.scss'],
  standalone: false
})
export class CatalogosPage implements OnInit {

  catalogos: Catalogo[] = [];

  constructor(
    private navCtrl: NavController,
    private catalogosService: CatalogosService
  ) { }

  ngOnInit() {
    this.cargarCatalogos();
  }

  /**
   * Cargar todos los catálogos
   */
  cargarCatalogos(): void {
    this.catalogosService.listarCatalogos(4).subscribe({
      next: (data: Catalogo[]) => {
        this.catalogos = data.map(c => ({
          ...c,
          Nombre: c.Nombre ? c.Nombre.trim() : ''
        }));
      },
      error: (err) => {
        console.error('Error al cargar catálogos:', err);
      }
    });
  }

  /**
   * Navegar a detalle de un catálogo enviando Id y Nombre
   * @param catalogo 
   */
  editarCatalogo(catalogo: Catalogo): void {
    if (catalogo.Id != null) {
      this.navCtrl.navigateForward(
        `/catalogos-detalle/${catalogo.Id}`, 
        {
          queryParams: { 
            nombre: catalogo.Nombre || ''  // enviamos el nombre del catálogo
          }
        }
      );
    } else {
      console.warn('El catálogo no tiene Id definido');
    }
  }

  /**
   * Agregar un nuevo catálogo
   */
  agregarCatalogo(): void {
    console.log('Agregar nuevo catálogo');
    // this.navCtrl.navigateForward('/catalogos-agregar');
  }
}
