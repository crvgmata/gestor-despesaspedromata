import type { Despesa } from '../features/despesas/types';

export type RootStackParamList = {
  Home: undefined;
  Perfil: undefined;
  Despesas: {
    nome: string;
    orcamento: number;
    despesaEditada?: { id: string; valor: number; data: string };
  };
  Detalhe: {
    despesa: Despesa;
    nome: string;
    orcamento: number;
  };
};
