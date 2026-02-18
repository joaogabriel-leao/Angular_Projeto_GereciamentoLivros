import { Component, input } from '@angular/core';
import { InterfaceLivro } from './interfaceLivro';

@Component({
  selector: 'app-livro',
  imports: [],
  templateUrl: './livro.html',
  styleUrl: './livro.css',
})
export class Livro {

  livro = input.required<InterfaceLivro>();   

  alternarFavorito() {
    this.livro().favorito = !this.livro().favorito 
  } 

}
