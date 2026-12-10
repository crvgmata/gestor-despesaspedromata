import { View, Text, StyleSheet } from 'react-native';
import { cores, espaco } from '../theme/theme';

type Props = {
  titulo: string;
  descricao: string;
};

export default function Card({ titulo, descricao }: Props) {
  return (
    <View style={styles.card}>
      <Text style={styles.titulo}>{titulo}</Text>
      <Text style={styles.texto}>{descricao}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: cores.vermelho,
    borderWidth: 1,
    borderColor: cores.branco,
    padding: espaco.medio,
    borderRadius: 6,
  },
  titulo: {
    fontSize: 16,
    fontWeight: 'bold',
    color: cores.branco,
    marginBottom: 4,
  },
  texto: {
    fontSize: 14,
    color: cores.branco,
  },
});
