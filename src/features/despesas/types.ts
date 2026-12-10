export type Categoria = 'Alimentação' | 'Transporte' | 'Lazer' | 'Contas' | 'Outros';
export type FiltroCategoria = 'Todas' | Categoria;

export type Despesa = {
  id: string;
  descricao: string;
  valor: number;
  categoria: Categoria;
  data: string;
  paga: boolean;
};

export function dataValida(texto: string) {
  const p = texto.trim().split('/');
  if (p.length !== 3) return false;

  const d = Number(p[0]);
  const m = Number(p[1]);
  const a = Number(p[2]);

  if (isNaN(d) || isNaN(m) || isNaN(a)) return false;
  if (d < 1 || d > 31 || m < 1 || m > 12 || a < 2000 || a > 2100) return false;
  if (m === 2 && d > 28) return false;
  if ((m === 4 || m === 6 || m === 9 || m === 11) && d > 30) return false;

  return true;
}
