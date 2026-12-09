import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { cores, espaco } from '../theme/theme';

type AppButtonProps = {
  titulo?: string;
  onPress: () => void;
  icone?: keyof typeof Ionicons.glyphMap;
  variante?: 'primario' | 'secundario';
};

export default function AppButton({
  titulo,
  onPress,
  icone,
  variante = 'primario',
}: AppButtonProps) {
  const eSecundario = variante === 'secundario';

  return (
    <TouchableOpacity
      style={[styles.botao, eSecundario ? styles.secundario : null]}
      activeOpacity={0.7}
      onPress={onPress}
    >
      {icone ? (
        <Ionicons
          name={icone}
          size={18}
          color={eSecundario ? cores.primaria : cores.fundo}
        />
      ) : null}
      {titulo ? (
        <Text style={[styles.texto, eSecundario ? styles.textoSecundario : null]}>
          {titulo}
        </Text>
      ) : null}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  botao: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: espaco.pequeno,
    padding: 14,
    borderRadius: 8,
    backgroundColor: cores.primaria,
  },
  secundario: {
    backgroundColor: cores.fundo,
    borderWidth: 1,
    borderColor: cores.primaria,
  },
  texto: {
    color: cores.fundo,
    fontWeight: 'bold',
    fontSize: 16,
  },
  textoSecundario: {
    color: cores.primaria,
  },
});
