import { Component, inject, signal } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';
import { cliente } from '../../tema/activo';
import { Marca } from '../compartido/marca';
import { Dia } from './dia/dia';

@Component({
  selector: 'app-portada',
  imports: [Dia, Marca, RouterLink],
  templateUrl: './portada.html',
  styleUrl: './portada.css',
})
export class Portada {
  protected readonly c = cliente.portada;
  protected readonly producto = cliente.producto;
  protected readonly menu = signal(false);

  constructor() {
    inject(Title).setTitle(this.c.tituloPagina);
    inject(Meta).updateTag({ name: 'description', content: this.c.descripcionPagina });
    inject(Meta).updateTag({ name: 'theme-color', content: cliente.colorNavegador });
  }
}
