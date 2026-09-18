import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { RouterModule, Routes } from '@angular/router';

import { CatalogosDetallePage } from './catalogos-detalle.page';
import { SepararCamelCasePipe } from '../../pipes/separar-camelcase.pipe';
import { ReactiveFormsModule } from '@angular/forms';

const routes: Routes = [
  { path: '', component: CatalogosDetallePage }
];

@NgModule({
  imports: [
    CommonModule,
    IonicModule,
    RouterModule.forChild(routes),
    ReactiveFormsModule
  ],
  declarations: [CatalogosDetallePage, SepararCamelCasePipe ]
})
export class CatalogosDetallePageModule {}
  