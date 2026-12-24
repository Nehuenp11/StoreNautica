import { Injectable, computed, signal } from '@angular/core';
import { Product } from './catalog';

@Injectable({ providedIn: 'root' })
export class Cart {
  readonly lines = signal<{ product: Product; qty: number }[]>([]);
  readonly count = computed(() => this.lines().reduce((n, l) => n + l.qty, 0));
  readonly total = computed(() => this.lines().reduce((n, l) => n + l.qty * (l.product.price ?? 0), 0));

  // Suma o resta sin superar el stock; en cero quita la línea.
  change(product: Product, delta: number): void {
    this.lines.update((lines) => {
      const found = lines.find((l) => l.product.id === product.id);
      const qty = Math.min(product.stock, Math.max(0, (found?.qty ?? 0) + delta));
      if (!found) return qty ? [...lines, { product, qty }] : lines;
      return lines.map((l) => (l === found ? { product, qty } : l)).filter((l) => l.qty);
    });
  }
}
