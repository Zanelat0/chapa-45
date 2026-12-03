
export interface Lanche {
  id: number
  nome: string
  descricao: string
  valor: number
  imagem: string
}

export const lanches: Lanche[] = [
  {
    id: 1,
    nome: 'X-Burger',
    descricao: 'Pão macio, hambúrguer bovino de 120g, queijo prato, alface e tomate.',
    valor: 18.9,
    imagem:
      import.meta.env.BASE_URL + 'fotos/lanche-1.jpg',
  },
  {
    id: 2,
    nome: 'X-Bacon',
    descricao: 'Hambúrguer bovino, fatias crocantes de bacon, queijo cheddar e molho especial.',
    valor: 24.5,
    imagem:
      import.meta.env.BASE_URL + 'fotos/lanche-2.jpg',
  },
  {
    id: 3,
    nome: 'Cachorro-Quente',
    descricao: 'Salsicha, purê de batata, vinagrete, milho, ervilha e batata palha.',
    valor: 14.0,
    imagem:
      import.meta.env.BASE_URL + 'fotos/lanche-3.jpg',
  },
  {
    id: 4,
    nome: 'Sanduíche Natural',
    descricao: 'Pão integral, peito de peru, ricota, cenoura ralada e folhas verdes.',
    valor: 16.5,
    imagem:
      import.meta.env.BASE_URL + 'fotos/lanche-4.jpg',
  },
  {
    id: 5,
    nome: 'Pizza Fatia',
    descricao: 'Fatia grande de pizza de mussarela com tomate e orégano.',
    valor: 9.9,
    imagem:
      import.meta.env.BASE_URL + 'fotos/lanche-5.jpg',
  },
  {
    id: 6,
    nome: 'Batata Frita',
    descricao: 'Porção crocante de batatas fritas com sal e opção de molho.',
    valor: 12.0,
    imagem:
      import.meta.env.BASE_URL + 'fotos/lanche-6.jpg',
  },
]

