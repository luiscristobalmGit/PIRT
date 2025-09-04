import { NgModule } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { BitacoraPageRoutingModule } from './bitacora-routing.module';
import { BitacoraPage } from './bitacora.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    IonicModule,
    BitacoraPageRoutingModule
  ],
  declarations: [BitacoraPage],
  providers: [DatePipe]  // <--- DatePipe para exportar fechas y mostrar correctamente
})
export class BitacoraPageModule {}
