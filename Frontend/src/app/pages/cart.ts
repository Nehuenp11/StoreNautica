import { CurrencyPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Cart } from '../core/cart';

@Component({
  imports: [CurrencyPipe, RouterLink],
  template: `
    <section class="page section-wrap">
      <h1>Carrito</h1>
      @for (l of cart.lines(); track l.product.id) {
        <p class="row">{{ l.product.name }}
          <button type="button" aria-label="Quitar uno" (click)="cart.change(l.product, -1)">−</button>
          {{ l.qty }}
          <button type="button" aria-label="Sumar uno" (click)="cart.change(l.product, 1)">+</button></p>
      } @empty { <p>Tu carrito está vacío. <a routerLink="/accesorios">Ver accesorios</a></p> }
      @if (cart.count()) {
        <p><strong>Total: {{ cart.total() | currency: '$' : 'symbol' : '1.0-0' }}</strong></p>
        <p>El pago online todavía no está habilitado.</p>
      }
    </section>`,
})
export class CartPage {
  protected readonly cart = inject(Cart);
}
