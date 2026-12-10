import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import type { Despesa } from './types';
import { cores, espaco } from '../../theme/theme';

type Props = {
  despesa: Despesa;
  onMarcar: (id: string) => void;
  onApagar: (id: string) => void;
  onAbrir: (despesa: Despesa) => void;
};

export default function DespesaItem({ despesa, onMarcar, onApagar, onAbrir }: Props) {
  return (
    <View style={styles.item}>
      <TouchableOpacity style={styles.check} onPress={() => onMarcar(despesa.id)}>
        <Text style={styles.checkTexto}>{despesa.paga ? 'OK' : ''}</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.info} onPress={() => onAbrir(despesa)}>
        <Text style={despesa.paga ? styles.nomeRiscado : styles.nome}>
          {despesa.descricao}
        </Text>
        <Text style={styles.detalhe}>
          {despesa.categoria} - {despesa.valor.toFixed(2)} € - {despesa.data}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.botaoApagar} onPress={() => onApagar(despesa.id)}>
        <Text style={styles.apagarTexto}>X</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: espaco.pequeno,
    borderWidth: 1,
    borderColor: cores.vermelho,
    padding: espaco.medio,
    borderRadius: 6,
  },
  check: {
    width: 30,
    height: 30,
    borderWidth: 1,
    borderColor: cores.vermelho,
    borderRadius: 4,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkTexto: { color: cores.vermelho, fontWeight: 'bold', fontSize: 12 },
  info: { flex: 1 },
  nome: { fontSize: 16, fontWeight: 'bold', color: cores.preto },
  nomeRiscado: { fontSize: 16, fontWeight: 'bold', color: cores.preto, textDecorationLine: 'line-through' },
  detalhe: { fontSize: 13, color: cores.vermelho },
  botaoApagar: {
    backgroundColor: cores.vermelho,
    width: 30,
    height: 30,
    borderRadius: 4,
    alignItems: 'center',
    justifyContent: 'center',
  },
  apagarTexto: { color: cores.branco, fontWeight: 'bold' },
});
