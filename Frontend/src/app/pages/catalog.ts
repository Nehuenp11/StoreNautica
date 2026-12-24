import { CurrencyPipe, TitleCasePipe } from '@angular/common';
import { Component, computed, input, linkedSignal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PRODUCTS, Section } from '../core/catalog';

@Component({
  imports: [RouterLink, CurrencyPipe, TitleCasePipe],
  template: `
    <section class="page section-wrap">
      <h1>{{ section() | titlecase }}</h1>
      <input type="search" placeholder="Buscar por nombre o marca" aria-label="Buscar"
        [value]="query()" (input)="query.set($any($event.target).value)" />
      <div class="grid">
        @for (p of results(); track p.id) {
          <a class="card" [routerLink]="['/producto', p.id]">
            <strong>{{ p.name }}</strong><span>{{ p.brand }}</span>
            <span>{{ p.price ? (p.price | currency: '$' : 'symbol' : '1.0-0') : 'Consultar' }}</span>
          </a>
        } @empty { <p>No hay resultados. Probá con otra búsqueda.</p> }
      </div>
    </section>`,
})
export class Catalog {
  readonly section = input.required<Section>();
  protected readonly query = linkedSignal({ source: this.section, computation: () => '' });
  protected readonly results = computed(() => {
    const q = this.query().trim().toLowerCase();
    return PRODUCTS.filter((p) => p.section === this.section() && `${p.name} ${p.brand}`.toLowerCase().includes(q));
  });
}
