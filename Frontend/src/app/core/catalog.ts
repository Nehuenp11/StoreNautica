export type Section = 'embarcaciones' | 'motores' | 'usados' | 'accesorios';

export interface Product {
  id: string;
  section: Section;
  name: string;
  brand: string;
  price: number | null; // null = "Consultar"
  stock: number;
  specs: Record<string, string>;
}

export const WHATSAPP = ''; // completar: 549 + área + número

// DATOS DE EJEMPLO. Reemplazar por la API de SIREN.
const item = (id: string, section: Section, name: string, brand: string,
  specs: Record<string, string>, price: number | null = null, stock = 1): Product =>
  ({ id, section, name, brand, specs, price, stock });

export const PRODUCTS: Product[] = [
  item('l160', 'embarcaciones', 'Lancha abierta 160', 'Astillero A', { Eslora: '4,80 m', Uso: 'Pesca' }),
  item('l190', 'embarcaciones', 'Lancha cuddy 190', 'Astillero B', { Eslora: '5,70 m', Uso: 'Paseo' }),
  item('m40', 'motores', 'Fuera de borda 40 HP', 'Marca A', { Potencia: '40 HP', Tiempos: '4' }),
  item('m90', 'motores', 'Fuera de borda 90 HP', 'Marca B', { Potencia: '90 HP', Tiempos: '4' }),
  item('u1', 'usados', 'Lancha 160 con motor 60 HP', 'Astillero A', { Motor: '60 HP 4T' }),
  item('a1', 'accesorios', 'Chaleco salvavidas', 'Genérico', { Talle: 'L' }, 45000, 8),
  item('a2', 'accesorios', 'Ancla 5 kg', 'Genérico', { Peso: '5 kg' }, 30000, 4),
];
