import { NgModule } from '@angular/core';
import { RouterModule, Routes, PreloadAllModules } from '@angular/router';
import { AuthGuard } from './guards/auth.guard';

const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', loadChildren: () => import('./pages/login/login.module').then(m => m.LoginPageModule) },
  { path: 'home', loadChildren: () => import('./pages/home/home.module').then(m => m.HomePageModule), canActivate: [AuthGuard] },
  { path: 'registro-app', loadChildren: () => import('./pages/registro-app/registro-app.module').then(m => m.RegistroAppPageModule), canActivate: [AuthGuard] },
  { path: 'catalogos', loadChildren: () => import('./pages/catalogos/catalogos.module').then(m => m.CatalogosPageModule), canActivate: [AuthGuard] },
  { path: 'catalogos-detalle/:id', loadChildren: () => import('./pages/catalogos-detalle/catalogos-detalle.module').then(m => m.CatalogosDetallePageModule), canActivate: [AuthGuard] },
  { path: 'configuracion', loadChildren: () => import('./pages/configuracion/configuracion.module').then(m => m.ConfiguracionPageModule), canActivate: [AuthGuard] },
  { path: 'bitacora', loadChildren: () => import('./pages/bitacora/bitacora.module').then(m => m.BitacoraPageModule), canActivate: [AuthGuard] }
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, { enableTracing: false, preloadingStrategy: PreloadAllModules })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule {}
