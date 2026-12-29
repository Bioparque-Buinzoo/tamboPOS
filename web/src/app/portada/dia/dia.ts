import {
  afterNextRender,
  Component,
  computed,
  DestroyRef,
  ElementRef,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { cliente } from '../../../tema/activo';
import { ALTO_LIENZO, ANCHO_LIENZO, CajaDemo } from '../../compartido/caja-demo/caja-demo';
import type { Pantalla } from '../../../tema/tipos';

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const suave = (t: number) => 1 - Math.pow(1 - t, 3);
const minutos = (h: string) => {
  const [hh, mm] = h.split(':').map(Number);
  return hh! * 60 + mm!;
};

/** Zonas de la maqueta (en px del lienzo de 1040×660) a las que se acerca la cámara. */
type Zona = { x: number; y: number; w: number; h: number };
const ZONAS: Record<string, Zona> = {
  todo: { x: 0, y: 0, w: ANCHO_LIENZO, h: ALTO_LIENZO },
  catalogo: { x: 176, y: 40, w: 530, h: 430 },
  ticket: { x: 664, y: 56, w: 376, h: 604 },
  cobro: { x: 664, y: 380, w: 376, h: 280 },
  dialogo: { x: 290, y: 100, w: 460, h: 460 },
  avisoConexion: { x: 354, y: 0, w: 508, h: 205 },
  pagoOffline: { x: 485, y: 216, w: 382, h: 237 },
  envios: { x: 426, y: 0, w: 614, h: 275 },
  motivo: { x: 153, y: 188, w: 393, h: 270 },
  descuento: { x: 690, y: 391, w: 350, h: 255 },
  beneficio: { x: 298, y: 140, w: 444, h: 380 },
  cierre: { x: 165, y: 30, w: 710, h: 600 },
  finanzas: { x: 176, y: 0, w: 864, h: 660 },
  voucher: { x: 180, y: 70, w: 680, h: 520 },
  apertura: { x: 300, y: 60, w: 440, h: 540 },
  derecha: { x: 600, y: 56, w: 440, h: 580 },
  devolucion: { x: 150, y: 40, w: 740, h: 580 },
  efectivo: { x: 290, y: 30, w: 460, h: 600 },
  bodega: { x: 190, y: 20, w: 660, h: 620 },
  getnet: { x: 170, y: 0, w: 700, h: ALTO_LIENZO },
  boleta: { x: 60, y: 0, w: 560, h: 520 },
};

/** Elige a qué parte de la pantalla mirar según lo que pasa en el paso. */
function zona(p: Pantalla): Zona {
  if ('tipo' in p && p.tipo === 'gestion' && p.vista.tipo === 'finanzas') return ZONAS['finanzas']!;
  // Bodega con un diálogo encima: se acerca al diálogo.
  if ('tipo' in p && p.tipo === 'gestion' && p.dialogo) return ZONAS['bodega']!;
  // Una máquina Getnet con su flujo al lado: se acerca a ambos.
  if ('tipo' in p && p.tipo === 'getnet' && p.maquinas.length === 1) {
    // Con la boleta ya impresa, un acercamiento sutil a la boleta.
    const v = p.maquinas[0]!.vista;
    return v.tipo === 'aprobado' && v.impresion === 'impresa' ? ZONAS['boleta']! : ZONAS['getnet']!;
  }
  // Login, plano del salón y demás pantallas completas: se ven enteras.
  if (!('modo' in p)) return ZONAS['todo']!;
  const f = p;
  const m = f.modal;
  if (m) {
    if (m.tipo === 'devolucion') {
      if (m.estado === 'elegido') return ZONAS['motivo']!;
      return m.estado === 'eligiendo' ? ZONAS['devolucion']! : ZONAS['dialogo']!;
    }
    if (m.tipo === 'beneficio') return ZONAS['beneficio']!;
    if (m.tipo === 'cierre') return ZONAS['cierre']!;
    if (m.tipo === 'efectivo') return ZONAS['efectivo']!;
    if (m.tipo === 'kds') return ZONAS['derecha']!;
    if (m.tipo === 'cobro' && m.medio === 'Pago offline' && m.estado === 'ingresando') {
      return ZONAS['pagoOffline']!;
    }
    if (m.tipo === 'cobro' && m.voucher) return ZONAS['voucher']!;
    if (m.tipo === 'apertura') return ZONAS['apertura']!;
    return ZONAS['dialogo']!;
  }
  if (f.conexion === 'sin-conexion') return ZONAS['avisoConexion']!;
  if (f.totalEnvios != null) return ZONAS['envios']!;
  if (f.guia === 'descuento') return ZONAS['descuento']!;
  if (f.guia === 'buscador') return ZONAS['catalogo']!;
  // En el salón, el aviso (p. ej. «Ronda 1 enviada») va arriba a lo ancho: se muestra la pantalla entera.
  if (f.modo === 'salon' && f.aviso) return ZONAS['todo']!;
  if (f.colaborador) return ZONAS['ticket']!;
  if (f.guia === 'cobrar' || f.descuento) return ZONAS['cobro']!;
  if (f.lineas.length) return ZONAS['ticket']!;
  return ZONAS['todo']!;
}

function guion(escenas: typeof cliente.portada.dia) {
  let inicio = 0;
  return escenas.map((escena) => {
    const fin = inicio + escena.duracion;
    const instantes =
      escena.instantes ?? escena.pasos.map((_, i) => (i * escena.duracion) / escena.pasos.length);
    const tramo = { ...escena, inicio, fin, instantes };
    inicio = fin;
    return tramo;
  });
}

@Component({
  selector: 'app-dia',
  imports: [CajaDemo, RouterLink],
  templateUrl: './dia.html',
  styleUrl: './dia.css',
  host: {
    '(document:keydown)': 'tecla($event)',
    '(document:visibilitychange)': 'visibilidad()',
    '(document:fullscreenchange)': 'comprobarPantalla()',
    '(document:pointerup)': 'finArrastre($event)',
    '(document:pointercancel)': 'finArrastre($event)',
  },
})
export class Dia {
  protected readonly intro = cliente.portada.intro;
  protected readonly escenas = guion(cliente.portada.dia);
  protected readonly duracion = this.escenas.at(-1)!.fin;
  protected readonly capitulos = this.escenas
    .filter((e) => e.capitulo)
    .map((e, i, lista) => ({
      ...e,
      hasta: lista[i + 1]?.inicio ?? this.duracion,
    }));
  private readonly audio = viewChild.required<ElementRef<HTMLAudioElement>>('audio');
  protected readonly silenciado = signal(false);
  protected readonly sinAudio = signal(false);
  protected readonly portada = signal(true);
  protected readonly reproduciendo = signal(false);
  protected readonly tiempo = signal(0);
  protected readonly terminado = computed(() => this.tiempo() >= this.duracion);
  protected readonly escena = computed(() => this.en(this.tiempo()));
  protected readonly local = computed(() => this.tiempo() - this.escena().inicio);
  protected readonly velocidad = signal(1);
  protected readonly menu = signal<'escenas' | 'velocidad' | null>(null);
  protected readonly previa = signal<number | null>(null);
  protected readonly pantallaCompleta = signal(false);
  protected readonly permiteAmpliar = signal(false);
  protected readonly quieto = signal(false);
  private readonly player = viewChild.required<ElementRef<HTMLElement>>('player');
  private readonly marco = viewChild.required<ElementRef<HTMLElement>>('marco');
  private readonly lente = signal({ w: 0, h: 0 });
  private frame = 0;
  private ultimo = 0;
  private puntero?: number;
  private continuar = false;

  protected en(segundo: number) {
    return this.escenas.find((e) => segundo < e.fin) ?? this.escenas.at(-1)!;
  }

  protected porcentaje(inicio: number, fin: number) {
    return clamp((this.tiempo() - inicio) / (fin - inicio)) * 100;
  }

  protected formato(t: number) {
    return Math.floor(t / 60) + ':' + String(Math.floor(t % 60)).padStart(2, '0');
  }

  protected readonly segundosEscena = computed(() => Math.floor(this.local()));
  protected readonly hora = computed(() => {
    const e = this.escena();
    const m = Math.round(lerp(minutos(e.hora), minutos(e.horaFin), this.local() / e.duracion));
    return String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0');
  });

  // Todas las posiciones dependen del mismo reloj, incluso al retroceder o pausar.
  protected readonly entrada = computed(() => (this.quieto() ? 1 : suave(clamp(this.local() / 0.65))));
  protected readonly relato = computed(() => {
    const e = this.escena();
    let texto = e.texto;
    for (const linea of e.relato ?? []) {
      if (linea.desde > this.local()) break;
      texto = linea.texto;
    }
    return texto;
  });
  private readonly paso = computed(() => {
    const instantes = this.escena().instantes;
    const proximo = instantes.findIndex((s) => s > this.local());
    return (proximo < 0 ? instantes.length : proximo) - 1;
  });
  protected readonly fotograma = computed(() => this.escena().pasos[this.paso()]);
  protected readonly camara = computed(() => {
    const { w, h } = this.lente();
    const actual = this.fotograma();
    if (!w || !h || !actual) return '';
    const e = this.escena();
    const i = this.paso();
    const objetivo = zona(actual);
    const anterior = e.pasos[i - 1];
    // Primero se ve la caja completa. Después la cámara guía la mirada al aviso o al botón.
    const panoramica = objetivo === ZONAS['avisoConexion'] || objetivo === ZONAS['descuento'];
    const origen = anterior ? zona(anterior) : panoramica ? ZONAS['todo']! : objetivo;
    const espera = objetivo === ZONAS['descuento'] ? 3.8 : panoramica ? 0.52 : 0;
    const t = this.quieto()
      ? 1
      : suave(clamp((this.local() - e.instantes[i]! - espera) / (panoramica ? 1 : 0.55)));
    const desde = this.encuadre(origen, w, h);
    const hasta = this.encuadre(objetivo, w, h);
    return (
      'translate(' +
      lerp(desde.x, hasta.x, t) +
      'px,' +
      lerp(desde.y, hasta.y, t) +
      'px) scale(' +
      lerp(desde.s, hasta.s, t) +
      ')'
    );
  });

  private encuadre(z: Zona, w: number, h: number) {
    const s = Math.min(w / z.w, h / z.h, 1.85);
    function situar(largo: number, lienzo: number, centro: number) {
      const margen = largo - lienzo * s;
      return margen >= 0 ? margen / 2 : clamp(largo / 2 - centro * s, margen, 0);
    }
    return { s, x: situar(w, ANCHO_LIENZO, z.x + z.w / 2), y: situar(h, ALTO_LIENZO, z.y + z.h / 2) };
  }

  constructor() {
    const destroy = inject(DestroyRef);
    afterNextRender(() => {
      const reduce = matchMedia('(prefers-reduced-motion: reduce)');
      const ajustar = () => this.quieto.set(reduce.matches);
      ajustar();
      reduce.addEventListener('change', ajustar);
      this.permiteAmpliar.set(document.fullscreenEnabled);
      const observer = new ResizeObserver(([entry]) => {
        if (entry) this.lente.set({ w: entry.contentRect.width, h: entry.contentRect.height });
      });
      observer.observe(this.marco().nativeElement);
      const pista = this.audio().nativeElement;
      destroy.onDestroy(() => {
        pista.pause();
        observer.disconnect();
        reduce.removeEventListener('change', ajustar);
        cancelAnimationFrame(this.frame);
      });
    });
  }

  inicio() {
    this.pausa();
    this.menu.set(null);
    this.continuar = false;
    this.portada.set(true);
    this.tiempo.set(0);
  }

  protected repetir() {
    this.buscar(0);
    this.reproducir();
  }

  protected alternar() {
    this.menu.set(null);
    if (this.reproduciendo()) this.pausa();
    else this.reproducir();
  }

  private reproducir() {
    if (this.reproduciendo()) return;
    if (this.terminado()) this.tiempo.set(0);
    this.portada.set(false);
    this.reproduciendo.set(true);
    this.ultimo = performance.now();
    if (!this.sinAudio()) {
      const pista = this.audio().nativeElement;
      this.alinearAudio();
      pista.play().then(
        () => {
          pista.muted = this.silenciado();
        },
        (error: DOMException) => {
          if (error.name !== 'AbortError') this.falloAudio();
        },
      );
    }
    this.frame = requestAnimationFrame(this.tick);
  }

  private pausa() {
    this.reproduciendo.set(false);
    cancelAnimationFrame(this.frame);
    this.audio().nativeElement.pause();
  }

  // La voz marca el tiempo incluso cuando está silenciada o se espera la descarga.
  // Si el archivo falla, la demostración sigue con el reloj del navegador.
  private readonly tick = (ahora: number) => {
    const pista = this.audio().nativeElement;
    if (this.sinAudio()) {
      const delta = (Math.max(0, ahora - this.ultimo) * this.velocidad()) / 1000;
      this.tiempo.set(Math.min(this.duracion, this.tiempo() + delta));
    } else if (pista.readyState && !pista.seeking) {
      this.tiempo.set(pista.ended ? this.duracion : Math.min(this.duracion, pista.currentTime));
    }
    this.ultimo = ahora;
    if (this.terminado()) {
      this.pausa();
      return;
    }
    this.frame = requestAnimationFrame(this.tick);
  };

  protected alinearAudio() {
    const pista = this.audio().nativeElement;
    if (pista.readyState && !this.sinAudio()) {
      pista.currentTime = this.tiempo();
    }
    pista.playbackRate = this.velocidad();
  }

  protected falloAudio() {
    this.sinAudio.set(true);
    this.audio().nativeElement.pause();
    this.silenciado.set(true);
  }

  protected buscar(t: number) {
    this.menu.set(null);
    this.portada.set(false);
    this.tiempo.set(clamp(t, 0, this.duracion));
    this.ultimo = performance.now();
    if (this.terminado()) this.pausa();
    if (this.reproduciendo()) this.alinearAudio();
  }

  protected ir(t: number) {
    const arrancar = this.portada() || this.terminado();
    this.buscar(t);
    if (arrancar) this.reproducir();
  }

  protected comenzarArrastre(evento: PointerEvent) {
    if (!evento.isPrimary || evento.button !== 0) return;
    this.puntero = evento.pointerId;
    this.continuar = this.reproduciendo();
    this.pausa();
  }

  protected finArrastre(evento: PointerEvent) {
    if (this.puntero !== evento.pointerId) return;
    this.puntero = undefined;
    if (this.continuar && !this.terminado()) this.reproducir();
    this.continuar = false;
    this.previa.set(null);
  }

  protected previsualizar(evento: PointerEvent) {
    const r = (evento.currentTarget as HTMLElement).getBoundingClientRect();
    this.previa.set(clamp((evento.clientX - r.left) / r.width) * this.duracion);
  }

  protected abrir(panel: 'escenas' | 'velocidad') {
    this.menu.update((v) => (v === panel ? null : panel));
  }

  protected ritmo(valor: number) {
    this.velocidad.set(valor);
    this.menu.set(null);
    this.audio().nativeElement.playbackRate = valor;
  }

  protected sonido() {
    this.menu.set(null);
    // WebKit necesita la acción directa del usuario para quitar el silencio en pausa.
    this.silenciado.update((valor) => !valor);
    this.audio().nativeElement.muted = this.silenciado();
    if (this.sinAudio()) {
      this.sinAudio.set(false);
      this.audio().nativeElement.load();
      if (this.reproduciendo()) {
        this.pausa();
        this.reproducir();
      }
    }
  }

  protected visibilidad() {
    if (document.hidden) {
      this.continuar = false;
      this.pausa();
    }
  }

  protected comprobarPantalla() {
    this.pantallaCompleta.set(!!document.fullscreenElement);
  }

  protected async ampliar() {
    this.menu.set(null);
    if (!this.permiteAmpliar()) return;
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await this.player().nativeElement.requestFullscreen();
    } catch {
      this.permiteAmpliar.set(false);
    }
  }

  protected tecla(ev: KeyboardEvent) {
    if (ev.altKey || ev.ctrlKey || ev.metaKey || ev.shiftKey) return;
    const tecla = ev.key.toLowerCase();
    const objetivo = ev.target as HTMLElement;
    if (tecla === 'escape') {
      this.menu.set(null);
      return;
    }
    if (objetivo.closest('select, a, input[type=radio]') || (tecla === ' ' && objetivo.closest('button'))) return;
    switch (tecla) {
      case ' ':
      case 'k':
        this.alternar();
        break;
      case 'arrowleft':
      case 'j':
        this.buscar(this.tiempo() - 10);
        break;
      case 'arrowright':
      case 'l':
        this.buscar(this.tiempo() + 10);
        break;
      case 'home':
        this.buscar(0);
        break;
      case 'end':
        this.buscar(this.duracion);
        break;
      case 'm':
        this.sonido();
        break;
      case 'f':
        void this.ampliar();
        break;
      default:
        return;
    }
    ev.preventDefault();
  }
}
