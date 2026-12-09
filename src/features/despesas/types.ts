export type Categoria = 'Alimentação' | 'Transporte' | 'Lazer' | 'Outros';

export type FiltroCategoria = 'Todas' | Categoria;

export type Despesa = {
  id: string;
  descricao: string;
  valor: number;
  categoria: Categoria;
  paga: boolean;
};
