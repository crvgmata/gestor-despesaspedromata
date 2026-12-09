import { useEffect, useState } from 'react';
import {
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../../navigation/types';
import type { Categoria, Despesa, FiltroCategoria } from './types';
import DespesaItem from './DespesaItem';
import AppButton from '../../components/AppButton';
import { cores, espaco } from '../../theme/theme';

type Props = NativeStackScreenProps<RootStackParamList, 'Despesas'>;

const CATEGORIAS: Categoria[] = ['Alimentação', 'Transporte', 'Lazer', 'Outros'];

const FILTROS: FiltroCategoria[] = [
  'Todas',
  'Alimentação',
  'Transporte',
  'Lazer',
  'Outros',
];

type Erros = {
  descricao?: string;
  valor?: string;
  categoria?: string;
};

const DESPESAS_INICIAIS: Despesa[] = [
  { id: '1', descricao: 'Almoço', valor: 8.5, categoria: 'Alimentação', paga: true },
  { id: '2', descricao: 'Passe metro', valor: 30, categoria: 'Transporte', paga: false },
];

export default function DespesasScreen({ navigation, route }: Props) {
  const { nome, orcamento } = route.params;

  const [despesas, setDespesas] = useState<Despesa[]>(DESPESAS_INICIAIS);
  const [descricao, setDescricao] = useState('');
  const [valor, setValor] = useState('');
  const [categoria, setCategoria] = useState<Categoria | ''>('');
  const [erros, setErros] = useState<Erros>({});
  const [filtro, setFiltro] = useState<FiltroCategoria>('Todas');

  const despesasFiltradas =
    filtro === 'Todas'
      ? despesas
      : despesas.filter((d) => d.categoria === filtro);

  const totalGasto = despesas.reduce((soma, d) => soma + d.valor, 0);

  useEffect(() => {
    navigation.setOptions({
      title: `Despesas (${totalGasto.toFixed(2)} €)`,
    });
  }, [totalGasto, navigation]);

  function adicionarDespesa() {
    const novosErros: Erros = {};
    const valorNumerico = Number(valor.replace(',', '.'));

    if (descricao.trim().length < 2) {
      novosErros.descricao = 'Escreve uma descrição (mín. 2 letras).';
    }

    if (valor.trim() === '' || isNaN(valorNumerico) || valorNumerico <= 0) {
      novosErros.valor = 'Indica um valor maior que 0.';
    }

    if (categoria === '') {
      novosErros.categoria = 'Escolhe uma categoria.';
    }

    setErros(novosErros);

    if (Object.keys(novosErros).length === 0 && categoria !== '') {
      const nova: Despesa = {
        id: String(Date.now()),
        descricao: descricao.trim(),
        valor: valorNumerico,
        categoria,
        paga: false,
      };

      setDespesas([...despesas, nova]);
      setDescricao('');
      setValor('');
      setCategoria('');
    }
  }

  function alternarPaga(id: string) {
    setDespesas(
      despesas.map((d) => (d.id === id ? { ...d, paga: !d.paga } : d))
    );
  }

  function eliminarDespesa(id: string) {
    setDespesas(despesas.filter((d) => d.id !== id));
  }

  return (
    <View style={styles.container}>
      <Text style={styles.resumo}>
        Olá {nome} · Orçamento: {orcamento.toFixed(2)} € · Restante:{' '}
        {(orcamento - totalGasto).toFixed(2)} €
      </Text>

      <View style={styles.form}>
        <TextInput
          style={[styles.input, erros.descricao ? styles.inputErro : null]}
          placeholder="Descrição (ex: Café)"
          value={descricao}
          onChangeText={setDescricao}
        />
        {erros.descricao ? <Text style={styles.erro}>{erros.descricao}</Text> : null}

        <TextInput
          style={[styles.input, erros.valor ? styles.inputErro : null]}
          placeholder="Valor em € (ex: 3.50)"
          keyboardType="decimal-pad"
          value={valor}
          onChangeText={setValor}
        />
        {erros.valor ? <Text style={styles.erro}>{erros.valor}</Text> : null}

        <View style={styles.categorias}>
          {CATEGORIAS.map((cat) => {
            const ativa = categoria === cat;
            return (
              <TouchableOpacity
                key={cat}
                style={[styles.chip, ativa ? styles.chipAtivo : null]}
                onPress={() => setCategoria(cat)}
              >
                <Text style={[styles.chipTexto, ativa ? styles.chipTextoAtivo : null]}>
                  {cat}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
        {erros.categoria ? <Text style={styles.erro}>{erros.categoria}</Text> : null}

        <AppButton titulo="Adicionar despesa" onPress={adicionarDespesa} />
      </View>

      <View style={styles.categorias}>
        {FILTROS.map((cat) => {
          const ativo = filtro === cat;
          return (
            <TouchableOpacity
              key={cat}
              style={[styles.chip, ativo ? styles.chipAtivo : null]}
              onPress={() => setFiltro(cat)}
            >
              <Text style={[styles.chipTexto, ativo ? styles.chipTextoAtivo : null]}>
                {cat}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      <FlatList
        data={despesasFiltradas}
        keyExtractor={(item) => item.id}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.lista}
        renderItem={({ item }) => (
          <DespesaItem
            despesa={item}
            onTogglePaga={alternarPaga}
            onEliminar={eliminarDespesa}
            onAbrirDetalhe={(d) => navigation.navigate('Detalhe', { despesa: d })}
          />
        )}
        ListEmptyComponent={
          <Text style={styles.vazio}>Sem despesas registadas.</Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: cores.fundo,
    padding: espaco.medio,
    gap: espaco.medio,
  },
  resumo: {
    fontSize: 15,
    fontWeight: 'bold',
    color: cores.secundario,
  },
  form: {
    gap: espaco.pequeno,
  },
  input: {
    borderWidth: 1,
    borderColor: cores.borda,
    borderRadius: 8,
    padding: 10,
    fontSize: 15,
    color: cores.texto,
  },
  inputErro: {
    borderColor: cores.perigo,
  },
  erro: {
    color: cores.perigo,
    fontSize: 12,
  },
  categorias: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: espaco.pequeno,
  },
  chip: {
    borderWidth: 1,
    borderColor: cores.borda,
    borderRadius: 16,
    paddingVertical: 6,
    paddingHorizontal: 12,
  },
  chipAtivo: {
    backgroundColor: cores.primaria,
    borderColor: cores.primaria,
  },
  chipTexto: {
    fontSize: 13,
    color: cores.texto,
  },
  chipTextoAtivo: {
    color: cores.fundo,
    fontWeight: 'bold',
  },
  lista: {
    gap: espaco.pequeno,
    paddingBottom: espaco.grande,
  },
  vazio: {
    textAlign: 'center',
    color: cores.secundario,
    marginTop: espaco.medio,
  },
});
