import { CurrencyPipe, KeyValuePipe } from '@angular/common';
import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Cart } from '../core/cart';
import { PRODUCTS } from '../core/catalog';

@Component({
  imports: [RouterLink, CurrencyPipe, KeyValuePipe],
  template: `
    <section class="page section-wrap">
      @if (product(); as p) {
        <h1>{{ p.name }}</h1>
        <div class="photo">Foto propia del producto</div>
        <p>{{ p.price ? (p.price | currency: '$' : 'symbol' : '1.0-0') : 'Precio a consultar' }}</p>
        <dl>@for (s of p.specs | keyvalue; track s.key) { <dt>{{ s.key }}</dt><dd>{{ s.value }}</dd> }</dl>
        @if (p.section === 'accesorios') {
          <button class="button button-dark" type="button" (click)="cart.change(p, 1)">Agregar al carrito</button>
        } @else {
          <a class="button button-dark" routerLink="/contacto" [queryParams]="{ producto: p.name }">Pedir cotización</a>
        }
      } @else { <h1>No encontramos ese producto</h1><a routerLink="/">Volver al inicio</a> }
    </section>`,
})
export class Detail {
  readonly id = input.required<string>();
  protected readonly cart = inject(Cart);
  protected readonly product = computed(() => PRODUCTS.find((p) => p.id === this.id()));
}
