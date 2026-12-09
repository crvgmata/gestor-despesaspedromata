import { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../../navigation/types';
import Header from '../../components/Header';
import Card from '../../components/Card';
import AppButton from '../../components/AppButton';
import { cores, espaco } from '../../theme/theme';

type Props = NativeStackScreenProps<RootStackParamList, 'Detalhe'>;

export default function DetalheDespesaScreen({ navigation, route }: Props) {
  const { despesa } = route.params;

  useEffect(() => {
    console.log('Abriu detalhe:', despesa.descricao);
    return () => console.log('Fechou detalhe:', despesa.descricao);
  }, [despesa.descricao]);

  return (
    <View style={styles.container}>
      <Header
        titulo={despesa.descricao}
        subtitulo={despesa.categoria}
      />

      <Card
        titulo="Valor"
        descricao={`${despesa.valor.toFixed(2)} €`}
      />

      <Card
        titulo="Estado"
        descricao={despesa.paga ? 'Paga' : 'Por pagar'}
      />

      <AppButton
        titulo="Voltar à lista"
        variante="secundario"
        onPress={() => navigation.goBack()}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: cores.fundo,
    padding: espaco.grande,
    gap: espaco.medio,
  },
});
