import { Component, computed, input } from '@angular/core';
import { cliente } from '../../../tema/activo';
import type { Linea, Maquina, MaquinaGetnet } from '../../../tema/tipos';
import { DineroPipe, iniciales } from '../formato';

/* Timbre electrónico de la boleta: un código apilado con el inicio y el fin de un PDF417. */
const FILAS_TIMBRE = 8;
const ALTO_FILA = 3;
const INICIO = [8, 1, 1, 1, 1, 1, 1, 3]; // barra, espacio, barra…
const FIN = [7, 1, 1, 3, 1, 1, 1, 2, 1];
const BLOQUES = 4; // indicador izquierdo, dos de datos e indicador derecho; 17 módulos cada uno
const ANCHO_TIMBRE = 17 + BLOQUES * 17 + 18;

/** Generador repetible a partir del número de boleta: el mismo número dibuja el mismo timbre. */
function aleatorio(semilla: string) {
  let h = 2166136261;
  for (const c of semilla) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return () => {
    h = Math.imul(h ^ (h >>> 15), 2246822507) ^ Math.imul(h ^ (h >>> 13), 3266489909);
    return ((h ^= h >>> 16) >>> 0) / 4294967296;
  };
}

/** Cuatro barras y cuatro espacios que suman 17 módulos, como una palabra del código. */
function palabra(azar: () => number) {
  const anchos = Array.from({ length: 8 }, () => 1);
  for (let resto = 9; resto > 0; resto--) {
    let i = Math.floor(azar() * 8);
    while (anchos[i]! >= 6) i = (i + 1) % 8;
    anchos[i]!++;
  }
  return anchos;
}

/**
 * Máquinas Getnet con la app de tamboPOS (App to App).
 * Cada pantalla mide 360×700 y se dibuja a escala dentro del lienzo de 1040×660.
 * Con una sola máquina, a su lado se ve lo que pasa en el sistema.
 */
@Component({
  selector: 'app-getnet-demo',
  imports: [DineroPipe],
  templateUrl: './getnet-demo.html',
  styleUrl: './getnet-demo.css',
})
export class GetnetDemo {
  readonly datos = input.required<MaquinaGetnet>();
  protected readonly iniciales = iniciales;
  protected readonly unica = computed(() => this.datos().maquinas.length === 1);
  protected readonly timbreAncho = ANCHO_TIMBRE;
  protected readonly timbreAlto = FILAS_TIMBRE * ALTO_FILA;
  private readonly timbres = new Map<string, string>();

  /** Trazado SVG del timbre de una boleta: filas de barras entre el inicio y el fin. */
  protected timbre(boleta: string) {
    const guardado = this.timbres.get(boleta);
    if (guardado) return guardado;
    const azar = aleatorio(boleta);
    let d = '';
    for (let fila = 0; fila < FILAS_TIMBRE; fila++) {
      const anchos = [...INICIO, ...Array.from({ length: BLOQUES }, () => palabra(azar)).flat(), ...FIN];
      let x = 0;
      anchos.forEach((w, i) => {
        if (i % 2 === 0) d += `M${x} ${fila * ALTO_FILA}h${w}v${ALTO_FILA}h${-w}z`;
        x += w;
      });
    }
    this.timbres.set(boleta, d);
    return d;
  }

  /** Cuenta o mesa que se lee en el encabezado (si la vista tiene una). */
  protected cuenta(v: Maquina['vista']) {
    return 'cuenta' in v ? v.cuenta : '';
  }

  protected rango(n: number) {
    return Array.from({ length: n }, (_, i) => i);
  }

  protected total(lineas: Linea[]) {
    return lineas.reduce((s, l) => s + l.cantidad * l.precio, 0);
  }

  protected iva(lineas: Linea[]) {
    const t = this.total(lineas);
    return Math.round(t - t / (1 + cliente.impuesto.tasa));
  }

  protected piezas(lineas: Linea[]) {
    return lineas.reduce((s, l) => s + l.cantidad, 0);
  }

  /** Cantidad de un producto en la cuenta (para la marca sobre su tarjeta). */
  protected enCuenta(lineas: Linea[], nombre: string) {
    return lineas.filter((l) => l.nombre === nombre).reduce((s, l) => s + l.cantidad, 0);
  }
}
