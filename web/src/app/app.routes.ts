import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', loadComponent: () => import('./portada/portada').then((m) => m.Portada) },
  { path: 'producto', loadComponent: () => import('./portada/producto/producto').then((m) => m.Producto) },
  { path: 'ingresar', loadComponent: () => import('./acceso/ingresar').then((m) => m.Ingresar) },
  { path: '**', redirectTo: '' },
];
