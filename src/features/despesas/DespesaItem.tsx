import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import type { Despesa } from './types';
import { cores, espaco } from '../../theme/theme';

type DespesaItemProps = {
  despesa: Despesa;
  onTogglePaga: (id: string) => void;
  onEliminar: (id: string) => void;
  onAbrirDetalhe: (despesa: Despesa) => void;
};

export default function DespesaItem({
  despesa,
  onTogglePaga,
  onEliminar,
  onAbrirDetalhe,
}: DespesaItemProps) {
  return (
    <View style={styles.item}>
      <TouchableOpacity onPress={() => onTogglePaga(despesa.id)}>
        <Ionicons
          name={despesa.paga ? 'checkbox-outline' : 'square-outline'}
          size={24}
          color={cores.primaria}
        />
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.info}
        onPress={() => onAbrirDetalhe(despesa)}
      >
        <Text style={[styles.descricao, despesa.paga ? styles.paga : null]}>
          {despesa.descricao}
        </Text>
        <Text style={styles.subtexto}>
          {despesa.categoria} · {despesa.valor.toFixed(2)} €
        </Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => onEliminar(despesa.id)}>
        <Ionicons name="trash-outline" size={22} color={cores.perigo} />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: espaco.pequeno,
    backgroundColor: cores.cartao,
    padding: espaco.medio,
    borderRadius: 8,
  },
  info: {
    flex: 1,
    gap: 2,
  },
  descricao: {
    fontSize: 16,
    fontWeight: 'bold',
    color: cores.texto,
  },
  paga: {
    textDecorationLine: 'line-through',
    color: cores.secundario,
  },
  subtexto: {
    fontSize: 13,
    color: cores.secundario,
  },
});
