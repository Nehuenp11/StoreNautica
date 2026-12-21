import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

interface HeroSlide {
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  link: string;
  linkLabel: string;
}

@Component({
  imports: [RouterOutlet],
  selector: 'app-root',
  templateUrl: './app.html',
})
export class App {
  protected readonly activeSlide = signal(0);

  protected readonly slides: HeroSlide[] = [
    {
      eyebrow: 'El verano empieza acá',
      title: 'Tu próxima aventura<br>está en el agua.',
      description:
        'Encontrá la embarcación ideal para explorar, compartir y disfrutar cada momento.',
      image:
        'https://images.unsplash.com/photo-1567899378494-47b22a2ae96a?auto=format&fit=crop&w=2200&q=85',
      imageAlt: 'Lancha navegando sobre el agua al atardecer',
      link: '#embarcaciones',
      linkLabel: 'Explorar embarcaciones',
    },
    {
      eyebrow: 'Potencia para llegar más lejos',
      title: 'El motor que te<br>lleva más allá.',
      description:
        'Tecnología, rendimiento y confianza para que solo te ocupes de disfrutar el viaje.',
      image:
        'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=2200&q=85',
      imageAlt: 'Experiencia de navegación en aguas abiertas',
      link: '#motores',
      linkLabel: 'Ver motores',
    },
    {
      eyebrow: 'Viví el aire libre',
      title: 'El agua es mejor<br>cuando se comparte.',
      description:
        'Todo lo que necesitás para preparar tu próxima salida, desde el primer día.',
      image:
        'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=2200&q=85',
      imageAlt: 'Paisaje natural junto al agua',
      link: '#equipamiento',
      linkLabel: 'Descubrir equipamiento',
    },
  ];

  protected nextSlide(): void {
    this.activeSlide.update((index) => (index + 1) % this.slides.length);
  }

  protected previousSlide(): void {
    this.activeSlide.update(
      (index) => (index - 1 + this.slides.length) % this.slides.length,
    );
  }

  protected goToSlide(index: number): void {
    this.activeSlide.set(index);
  }
}
