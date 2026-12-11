import { useEffect, useState } from 'react';
import {
  FlatList,
  Keyboard,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../../navigation/types';
import { dataValida } from './types';
import type { Categoria, Despesa, FiltroCategoria } from './types';
import DespesaItem from './DespesaItem';
import AppButton from '../../components/AppButton';
import { cores, espaco } from '../../theme/theme';

type Props = NativeStackScreenProps<RootStackParamList, 'Despesas'>;

const categorias: Categoria[] = ['Alimentação', 'Transporte', 'Lazer', 'Contas', 'Outros'];
const filtros: FiltroCategoria[] = ['Todas', 'Alimentação', 'Transporte', 'Lazer', 'Contas', 'Outros'];

export default function DespesasScreen({ navigation, route }: Props) {
  const { nome, orcamento } = route.params;

  const [despesas, setDespesas] = useState<Despesa[]>([
    { id: '1', descricao: 'Almoço', valor: 8.5, categoria: 'Alimentação', data: '10/12/2026', paga: true },
    { id: '2', descricao: 'Metro', valor: 30, categoria: 'Transporte', data: '09/12/2026', paga: false },
  ]);

  const [descricao, setDescricao] = useState('');
  const [valor, setValor] = useState('');
  const [data, setData] = useState('');
  const [categoria, setCategoria] = useState<Categoria | ''>('');
  const [filtro, setFiltro] = useState<FiltroCategoria>('Todas');
  const [erro, setErro] = useState('');

  let total = 0;
  for (let i = 0; i < despesas.length; i++) {
    total = total + despesas[i].valor;
  }

  const listaFiltrada =
    filtro === 'Todas' ? despesas : despesas.filter((d) => d.categoria === filtro);

  useEffect(() => {
    navigation.setOptions({ title: `Despesas (${total.toFixed(2)} €)` });
  }, [total, navigation]);

  useEffect(() => {
    const editada = route.params.despesaEditada;
    if (editada) {
      setDespesas((lista) =>
        lista.map((item) =>
          item.id === editada.id
            ? { ...item, valor: editada.valor, data: editada.data }
            : item
        )
      );
    }
  }, [route.params.despesaEditada]);

  function adicionar() {
    const numero = Number(valor.replace(',', '.'));

    if (descricao.trim() === '') 
    { setErro('Escreve uma descrição.'); 
      return; 
    }

    if (isNaN(numero) || numero <= 0) 
      { setErro('Valor tem de ser maior que 0.'); 
        return; 
      }
    if (!dataValida(data)) 
      {
       setErro('Data inválida. Usa DD/MM/AAAA.');
       return; 
      }
    if (categoria === '') 
      {
       setErro('Escolhe uma categoria.'); 
       return; 
      }

    const nova: Despesa = {
      id: String(Date.now()),
      descricao: descricao.trim(),
      valor: numero,
      categoria,
      data: data.trim(),
      paga: false,
    };

    setDespesas([...despesas, nova]);
    setDescricao('');
    setValor('');
    setData('');
    setCategoria('');
    setErro('');
    Keyboard.dismiss();
  }

  function marcarPaga(id: string) {
    setDespesas(despesas.map((item) => (item.id === id ? { ...item, paga: !item.paga } : item)));
  }

  function apagar(id: string) {
    setDespesas(despesas.filter((item) => item.id !== id));
  }

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <View style={styles.container}>
        <Text style={styles.topo}>
          {nome} - Orçamento: {orcamento.toFixed(2)} € (Sobra: {(orcamento - total).toFixed(2)} €)
        </Text>

        <TextInput
          style={styles.input}
          placeholder="Descrição"
          value={descricao}
          onChangeText={setDescricao}
        />

        <View style={styles.linha}>
          <TextInput
            style={[styles.input, styles.metade]}
            placeholder="Valor (€)"
            keyboardType="decimal-pad"
            value={valor}
            onChangeText={setValor}
          />
          <TextInput
            style={[styles.input, styles.metade]}
            placeholder="DD/MM/AAAA"
            maxLength={10}
            value={data}
            onChangeText={setData}
          />
        </View>

        <View style={styles.linha}>
          {categorias.map((cat) => (
            <TouchableOpacity
              key={cat}
              style={categoria === cat ? styles.ativo : styles.opcao}
              onPress={() => setCategoria(cat)}
            >
              <Text style={categoria === cat ? styles.textoAtivo : styles.textoOpcao}>{cat}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {erro ? <Text style={styles.erro}>{erro}</Text> : null}

        <AppButton titulo="Adicionar" onPress={adicionar} />

        <Text style={styles.subtitulo}>Filtrar:</Text>
        <View style={styles.linha}>
          {filtros.map((item) => (
            <TouchableOpacity
              key={item}
              style={filtro === item ? styles.ativo : styles.opcao}
              onPress={() => setFiltro(item)}
            >
              <Text style={filtro === item ? styles.textoAtivo : styles.textoOpcao}>{item}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <FlatList
          data={listaFiltrada}
          keyExtractor={(item) => item.id}
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode="on-drag"
          contentContainerStyle={styles.lista}
          renderItem={({ item }) => (
            <DespesaItem
              despesa={item}
              onMarcar={marcarPaga}
              onApagar={apagar}
              onAbrir={(d) => navigation.navigate('Detalhe', { despesa: d, nome, orcamento })}
            />
          )}
          ListEmptyComponent={<Text style={styles.vazio}>Nenhuma despesa encontrada.</Text>}
        />
      </View>
    </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: cores.branco, padding: espaco.medio, gap: espaco.pequeno },
  topo: { fontSize: 15, fontWeight: 'bold', color: cores.vermelho },
  subtitulo: { fontSize: 14, fontWeight: 'bold', color: cores.vermelho },
  input: {
    borderWidth: 1,
    borderColor: cores.vermelho,
    borderRadius: 6,
    padding: 10,
    fontSize: 15,
    color: cores.preto,
  },
  metade: { flex: 1 },
  erro: { color: cores.vermelho, fontSize: 12 },
  linha: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  opcao: {
    borderWidth: 1,
    borderColor: cores.vermelho,
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 4,
  },
  ativo: {
    borderWidth: 1,
    borderColor: cores.vermelho,
    backgroundColor: cores.vermelho,
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 4,
  },
  textoOpcao: { color: cores.vermelho, fontSize: 13 },
  textoAtivo: { color: cores.branco, fontSize: 13, fontWeight: 'bold' },
  lista: { gap: espaco.pequeno, paddingBottom: espaco.grande },
  vazio: { textAlign: 'center', color: cores.preto, marginTop: espaco.medio },
});
