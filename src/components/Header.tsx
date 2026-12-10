import { View, Text, StyleSheet } from 'react-native';
import { cores, espaco } from '../theme/theme';

type Props = {
  titulo: string;
  subtitulo?: string;
};

export default function Header({ titulo, subtitulo }: Props) {
  return (
    <View style={styles.box}>
      <Text style={styles.titulo}>{titulo}</Text>
      {subtitulo ? <Text style={styles.subtitulo}>{subtitulo}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    marginBottom: espaco.pequeno,
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    color: cores.vermelho,
  },
  subtitulo: {
    fontSize: 15,
    color: cores.preto,
    marginTop: 4,
  },
});
