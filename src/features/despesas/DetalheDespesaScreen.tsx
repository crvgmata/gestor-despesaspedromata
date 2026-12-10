import { useEffect, useState } from 'react';
import {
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
import Header from '../../components/Header';
import Card from '../../components/Card';
import AppButton from '../../components/AppButton';
import { cores, espaco } from '../../theme/theme';

type Props = NativeStackScreenProps<RootStackParamList, 'Detalhe'>;

export default function DetalheDespesaScreen({ navigation, route }: Props) {
  const { despesa, nome, orcamento } = route.params;
  const [valor, setValor] = useState(String(despesa.valor));
  const [data, setData] = useState(despesa.data);
  const [erro, setErro] = useState('');

  useEffect(() => {
    console.log('Abriu:', despesa.descricao);
    return () => console.log('Fechou:', despesa.descricao);
  }, [despesa.descricao]);

  function salvar() {
    const numero = Number(valor.replace(',', '.'));
    if (isNaN(numero) || numero <= 0) { setErro('Valor inválido.'); return; }
    if (!dataValida(data)) { setErro('Data inválida (DD/MM/AAAA).'); return; }

    Keyboard.dismiss();
    navigation.popTo('Despesas', {
      nome,
      orcamento,
      despesaEditada: { id: despesa.id, valor: numero, data: data.trim() },
    });
  }

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <View style={styles.container}>
        <Header titulo={despesa.descricao} subtitulo={despesa.categoria} />

        <View style={styles.caixa}>
          <View style={styles.esquerda}>
            <Text style={styles.titulo}>Valor (€)</Text>
            <TextInput
              style={styles.input}
              keyboardType="decimal-pad"
              value={valor}
              onChangeText={setValor}
            />
          </View>
          <TouchableOpacity style={styles.botao} onPress={salvar}>
            <Text style={styles.botaoTexto}>Salvar</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.caixa}>
          <View style={styles.esquerda}>
            <Text style={styles.titulo}>Data (DD/MM/AAAA)</Text>
            <TextInput
              style={styles.input}
              maxLength={10}
              value={data}
              onChangeText={setData}
            />
          </View>
          <TouchableOpacity style={styles.botao} onPress={salvar}>
            <Text style={styles.botaoTexto}>Salvar</Text>
          </TouchableOpacity>
        </View>

        {erro ? <Text style={styles.erro}>{erro}</Text> : null}

        <Card titulo="Estado" descricao={despesa.paga ? 'Paga' : 'Por pagar'} />
        <AppButton titulo="Voltar" branco onPress={() => navigation.goBack()} />
      </View>
    </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: cores.branco, padding: espaco.grande, gap: espaco.medio },
  caixa: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: cores.vermelho,
    padding: espaco.medio,
    borderRadius: 6,
  },
  esquerda: { flex: 1 },
  titulo: { fontSize: 16, fontWeight: 'bold', color: cores.branco },
  input: { fontSize: 15, color: cores.branco, paddingVertical: 4 },
  botao: { backgroundColor: cores.branco, paddingVertical: 6, paddingHorizontal: 12, borderRadius: 4 },
  botaoTexto: { color: cores.vermelho, fontWeight: 'bold' },
  erro: { color: cores.vermelho, fontSize: 13 },
});
