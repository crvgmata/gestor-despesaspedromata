import { Image, ScrollView, StyleSheet } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../../navigation/types';
import Header from '../../components/Header';
import Card from '../../components/Card';
import AppButton from '../../components/AppButton';
import { cores, espaco } from '../../theme/theme';


type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

export default function HomeScreen({ navigation }: Props) {
  return (
    <ScrollView style={styles.tela} contentContainerStyle={styles.container}>
      <Header
        titulo="Gestor de Despesas"
      />

      <Card
        titulo="Registar gastos"
        descricao="Adiciona despesas com valor e categoria."
      />
      <Card
        titulo="Filtrar lista"
        descricao="Escolhe uma categoria para filtrar."
      />
      <Card
        titulo="Total"
        descricao="Mostra quanto já gastaste no topo."
      />

      <AppButton
        titulo="Entrar"
        onPress={() => navigation.navigate('Perfil')}
      />
      <Image
        source={require('../../../assets/logo_gestordepesa.jpeg')}
        style={styles.logo}
        resizeMode="contain"
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: cores.branco,
  },
  container: {
    padding: espaco.grande,
    paddingTop: 60,
    gap: espaco.medio,
  },
  logo: {
    width: 320,
    height: 320,
    alignSelf: 'center',
    marginTop: 1,
  },
});
