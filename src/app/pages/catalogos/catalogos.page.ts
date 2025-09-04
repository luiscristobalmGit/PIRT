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
        // Asegurarse que Nombre no sea undefined antes de trim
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
   * Navegar a detalle de un catálogo
   * @param catalogo 
   */
  editarCatalogo(catalogo: Catalogo): void {
    if (catalogo.Id != null) {
      this.navCtrl.navigateForward(`/catalogos-detalle/${catalogo.Id}`);
    } else {
      console.warn('El catálogo no tiene Id definido');
    }
  }

  /**
   * Agregar un nuevo catálogo
   */
  agregarCatalogo(): void {
    console.log('Agregar nuevo catálogo');
    // Aquí puedes navegar a una página de "Agregar" si la tienes
    // this.navCtrl.navigateForward('/catalogos-agregar');
  }
}
