import { InterfaceLivro } from "./componentes/livro/interfaceLivro"


export const livros: InterfaceLivro[] = [
    {
    titulo: 'Cidade de Deus',
    genero: {
        id: "drama",
        value: "drama",
        livros: []
    },
    favorito: false,
    autoria: 'Fernando Meirelles',
    imagem: 'https://picsum.photos/seed/cidade-de-deus/300/450'
  },
  {
    titulo: 'O Auto da Compadecida',
    genero: {
        id: 'Comédia',
        value: 'Comédia',
        livros: []
    },
    favorito: false,
    autoria: 'Guel Arraes',
    imagem: 'https://picsum.photos/seed/auto-da-compadecida/300/450'
  },
  {
    titulo: 'Orgulho e Preconceito',
    autoria: 'Jane Austen',
    favorito: false,
    imagem: 'https://placehold.co/200x300?text=Orgulho+e+Preconceito',
    genero: { id: 'romance', value: 'romance', livros: [] }
  },
  {
    titulo: 'Como Eu Era Antes de Você',
    autoria: 'Jojo Moyes',
    favorito: false,
    imagem: 'https://placehold.co/200x300?text=Como+Eu+Era+Antes+de+Voce',
    genero: { id: 'romance', value: 'romance', livros: [] }
  },

  {
    titulo: 'Assassinato no Expresso do Oriente',
    autoria: 'Agatha Christie',
    favorito: false,
    imagem: 'https://placehold.co/200x300?text=Expresso+do+Oriente',
    genero: { id: 'misterio', value: 'misterio', livros: [] }
  },
  {
    titulo: 'O Silêncio dos Inocentes',
    autoria: 'Thomas Harris',
    favorito: false,
    imagem: 'https://placehold.co/200x300?text=Silencio+dos+Inocentes',
    genero: { id: 'misterio', value: 'misterio', livros: [] }
  },

  {
    titulo: 'O Nome do Vento',
    autoria: 'Patrick Rothfuss',
    favorito: false,
    imagem: 'https://placehold.co/200x300?text=O+Nome+do+Vento',
    genero: { id: 'fantasia', value: 'fantasia', livros: [] }
  },
  {
    titulo: 'A Sociedade do Anel',
    autoria: 'J. R. R. Tolkien',
    favorito: false,
    imagem: 'https://placehold.co/200x300?text=Sociedade+do+Anel',
    genero: { id: 'fantasia', value: 'fantasia', livros: [] }
  },

  {
    titulo: 'Duna',
    autoria: 'Frank Herbert',
    favorito: false,
    imagem: 'https://placehold.co/200x300?text=Duna',
    genero: { id: 'ficcao-cientifica', value: 'ficcao-cientifica', livros: [] }
  },
  {
    titulo: 'Fundação',
    autoria: 'Isaac Asimov',
    favorito: false,
    imagem: 'https://placehold.co/200x300?text=Fundacao',
    genero: { id: 'ficcao-cientifica', value: 'ficcao-cientifica', livros: [] }
  },

  {
    titulo: 'Clean Code',
    autoria: 'Robert C. Martin',
    favorito: false,
    imagem: 'https://placehold.co/200x300?text=Clean+Code',
    genero: { id: 'tecnicos', value: 'tecnicos', livros: [] }
  },
  {
    titulo: 'Entendendo Algoritmos',
    autoria: 'Aditya Bhargava',
    favorito: false,
    imagem: 'https://placehold.co/200x300?text=Entendendo+Algoritmos',
    genero: { id: 'tecnicos', value: 'tecnicos', livros: [] }
  }
]