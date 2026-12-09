import { ScrollView, StyleSheet } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../../navigation/types';
import Header from '../../components/Header';
import Card from '../../components/Card';
import AppButton from '../../components/AppButton';
import { cores, espaco } from '../../theme/theme';

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

export default function HomeScreen({ navigation }: Props) {
  return (
    <ScrollView
      style={styles.ecra}
      contentContainerStyle={styles.container}
    >
      <Header
        titulo="Gestor de Despesas"
        subtitulo="Regista e controla os teus gastos."
      />

      <Card
        titulo="Adicionar despesas"
        descricao="Guarda o valor, descrição e categoria."
      />
      <Card
        titulo="Filtrar gastos"
        descricao="Vê as despesas por categoria."
      />
      <Card
        titulo="Ver total"
        descricao="O total aparece no topo do ecrã."
      />

      <AppButton
        titulo="Começar"
        onPress={() => navigation.navigate('Perfil')}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  ecra: {
    flex: 1,
    backgroundColor: cores.fundo,
  },
  container: {
    padding: espaco.grande,
    paddingTop: 64,
    gap: espaco.medio,
  },
});
