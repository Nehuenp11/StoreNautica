import { Component, input, signal } from '@angular/core';
import { WHATSAPP } from '../core/catalog';

@Component({
  template: `
    <section class="page section-wrap">
      <h1>{{ title() }}</h1>
      @if (producto()) { <p>Consulta por: {{ producto() }}</p> }
      <form (submit)="send($event)">
        <label>Nombre <input name="nombre" required /></label>
        <label>Teléfono <input name="telefono" type="tel" required /></label>
        <label>Detalle <textarea name="detalle" rows="4" required></textarea></label>
        <button class="button button-dark">Enviar por WhatsApp</button>
      </form>
      @if (error()) { <p role="alert">Falta configurar el número de WhatsApp.</p> }
    </section>`,
})
export class Inquiry {
  readonly title = input('Contacto');
  readonly producto = input<string>();
  protected readonly error = signal(false);

  protected send(event: Event): void {
    event.preventDefault();
    if (!WHATSAPP) return this.error.set(true);
    const d = new FormData(event.target as HTMLFormElement);
    const text = [this.title(), this.producto(), d.get('nombre'), d.get('telefono'), d.get('detalle')]
      .filter(Boolean).join('\n');
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
  }
}
