import { Routes } from '@angular/router';

const catalog = () => import('./pages/catalog').then((m) => m.Catalog);
const inquiry = () => import('./pages/inquiry').then((m) => m.Inquiry);

export const routes: Routes = [
  { path: '', loadComponent: () => import('./pages/home').then((m) => m.Home) },
  ...['embarcaciones', 'motores', 'usados', 'accesorios'].map((section) => ({
    path: section, loadComponent: catalog, data: { section },
  })),
  { path: 'producto/:id', loadComponent: () => import('./pages/detail').then((m) => m.Detail) },
  { path: 'carrito', loadComponent: () => import('./pages/cart').then((m) => m.CartPage) },
  { path: 'taller', loadComponent: inquiry, data: { title: 'Turno de taller' } },
  { path: 'contacto', loadComponent: inquiry, data: { title: 'Contacto' } },
  { path: 'arrepentimiento', loadComponent: inquiry, data: { title: 'Arrepentimiento de compra' } },
  { path: '**', redirectTo: '' },
];
