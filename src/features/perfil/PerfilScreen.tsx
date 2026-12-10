import { useState } from 'react';
import {
  Keyboard,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableWithoutFeedback,
  View,
} from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../../navigation/types';
import Header from '../../components/Header';
import AppButton from '../../components/AppButton';
import { cores, espaco } from '../../theme/theme';

type Props = NativeStackScreenProps<RootStackParamList, 'Perfil'>;

export default function PerfilScreen({ navigation }: Props) {
  const [nome, setNome] = useState('');
  const [orcamento, setOrcamento] = useState('');
  const [erroNome, setErroNome] = useState('');
  const [erroOrcamento, setErroOrcamento] = useState('');

  function continuar() {
    let temErro = false;
    const valor = Number(orcamento.replace(',', '.'));

    if (nome.trim().length < 2) {
      setErroNome('Escreve o teu nome.');
      temErro = true;
    } else {
      setErroNome('');
    }

    if (orcamento.trim() === '' || isNaN(valor) || valor <= 0) {
      setErroOrcamento('Escreve um valor maior que 0.');
      temErro = true;
    } else {
      setErroOrcamento('');
    }

    if (!temErro) {
      Keyboard.dismiss();
      navigation.navigate('Despesas', {
        nome: nome.trim(),
        orcamento: valor,
      });
    }
  }

  return (
    <ScrollView
      style={styles.tela}
      contentContainerStyle={styles.scroll}
      keyboardShouldPersistTaps="handled"
      keyboardDismissMode="on-drag"
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View style={styles.container}>
          <Header titulo="Perfil" subtitulo="Preenche os teus dados" />

          <View style={styles.campo}>
            <Text style={styles.label}>Nome</Text>
            <TextInput
              style={styles.input}
              placeholder="Teu nome"
              value={nome}
              onChangeText={setNome}
            />
            {erroNome ? <Text style={styles.erro}>{erroNome}</Text> : null}
          </View>

          <View style={styles.campo}>
            <Text style={styles.label}>Orçamento (€)</Text>
            <TextInput
              style={styles.input}
              placeholder="Ex: 200"
              keyboardType="decimal-pad"
              value={orcamento}
              onChangeText={setOrcamento}
            />
            {erroOrcamento ? <Text style={styles.erro}>{erroOrcamento}</Text> : null}
          </View>

          <AppButton titulo="Continuar" onPress={continuar} />
        </View>
      </TouchableWithoutFeedback>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: cores.branco,
  },
  scroll: {
    flexGrow: 1,
  },
  container: {
    flex: 1,
    padding: espaco.grande,
    gap: espaco.medio,
  },
  campo: {
    gap: 6,
  },
  label: {
    fontSize: 15,
    fontWeight: 'bold',
    color: cores.vermelho,
  },
  input: {
    borderWidth: 1,
    borderColor: cores.vermelho,
    borderRadius: 6,
    padding: 10,
    fontSize: 16,
    color: cores.preto,
    backgroundColor: cores.branco,
  },
  erro: {
    color: cores.vermelho,
    fontSize: 13,
  },
});
