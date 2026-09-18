// registro-app-routing.module.ts
import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { RegistroAppPage } from './registro-app.page';

const routes: Routes = [
  {
    path: '',
    component: RegistroAppPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class RegistroAppPageRoutingModule {}