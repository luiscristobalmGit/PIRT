import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { NavController } from '@ionic/angular';
import { CatalogosService, Catalogo } from '../../services/catalogos.service';

@Component({
  selector: 'app-catalogos-detalle',
  templateUrl: './catalogos-detalle.page.html',
  styleUrls: ['./catalogos-detalle.page.scss'],
  standalone: false
})
export class CatalogosDetallePage implements OnInit {
  catalogo: Catalogo | null = null;
  registros: Catalogo[] = [];
  cargandoRegistros = false;

  constructor(
    private route: ActivatedRoute,
    private navCtrl: NavController,
    private catalogosService: CatalogosService
  ) {}

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (id) this.cargarDetalle(id);
  }

  cargarDetalle(id: number): void {
    this.cargandoRegistros = true;
    this.catalogosService.obtenerCatalogo(id).subscribe({
      next: (data: Catalogo[]) => {
        if (data && data.length > 0) {
          this.catalogo = data[0];
          this.registros = data;
        }
        this.cargandoRegistros = false;
      },
      error: (err) => {
        console.error('Error al cargar detalle del catálogo:', err);
        this.cargandoRegistros = false;
      }
    });
  }

  // Devuelve key/value de un objeto para iterar en template
  getEntries(obj: Catalogo | any): { key: string; value: any }[] {
    // console.log(Object.entries(obj).map(([key, value]) => ({ key, value })));
    return obj ? Object.entries(obj).map(([key, value]) => ({ key, value })) : [];
  }

  agregarRegistro(): void {
    console.log('Agregar nuevo registro en catálogo', this.catalogo?.Id);
  }

  editarRegistro(registro: Catalogo | any): void {
    console.log('Editar registro', registro);
  }

  eliminarRegistro(registro: Catalogo | any): void {
    console.log('Eliminar registro', registro);
  }

  regresar(): void {
    this.navCtrl.back();
  }
}
