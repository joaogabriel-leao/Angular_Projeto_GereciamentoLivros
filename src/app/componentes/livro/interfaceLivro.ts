export interface InterfaceLivro {
    titulo : string;
    autoria : string;
    imagem: string;
    favorito : boolean;
    genero: InterfaceListaLivro;
}

export interface InterfaceListaLivro {
    id : string;
    value: string;
    livros: InterfaceLivro[]
}
