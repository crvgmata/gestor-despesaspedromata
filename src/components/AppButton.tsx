import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { cores } from '../theme/theme';

type Props = {
  titulo: string;
  onPress: () => void;
  branco?: boolean;
};

export default function AppButton({ titulo, onPress, branco }: Props) {
  return (
    <TouchableOpacity
      style={branco ? styles.botaoBranco : styles.botao}
      onPress={onPress}
    >
      <Text style={branco ? styles.textoVermelho : styles.textoBranco}>
        {titulo}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  botao: {
    backgroundColor: cores.vermelho,
    padding: 12,
    borderRadius: 6,
    alignItems: 'center',
  },
  botaoBranco: {
    backgroundColor: cores.branco,
    borderWidth: 1,
    borderColor: cores.vermelho,
    padding: 12,
    borderRadius: 6,
    alignItems: 'center',
  },
  textoBranco: {
    color: cores.branco,
    fontSize: 16,
    fontWeight: 'bold',
  },
  textoVermelho: {
    color: cores.vermelho,
    fontSize: 16,
    fontWeight: 'bold',
  },
});
