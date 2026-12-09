import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../../navigation/types';
import Header from '../../components/Header';
import AppButton from '../../components/AppButton';
import { cores, espaco } from '../../theme/theme';

type Props = NativeStackScreenProps<RootStackParamList, 'Perfil'>;

type Erros = {
  nome?: string;
  orcamento?: string;
};

export default function PerfilScreen({ navigation }: Props) {
  const [nome, setNome] = useState('');
  const [orcamento, setOrcamento] = useState('');
  const [erros, setErros] = useState<Erros>({});

  function avancar() {
    const novosErros: Erros = {};
    const valor = Number(orcamento.replace(',', '.'));

    if (nome.trim().length < 2) {
      novosErros.nome = 'Escreve um nome com pelo menos 2 letras.';
    }

    if (orcamento.trim() === '' || isNaN(valor) || valor <= 0) {
      novosErros.orcamento = 'Indica um orçamento maior que 0.';
    }

    setErros(novosErros);

    if (Object.keys(novosErros).length === 0) {
      navigation.navigate('Despesas', {
        nome: nome.trim(),
        orcamento: valor,
      });
    }
  }

  return (
    <KeyboardAvoidingView
      style={styles.ecra}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
      >
        <Header
          titulo="O teu perfil"
          subtitulo="Define o teu nome e o limite de gastos."
        />

        <View style={styles.campo}>
          <Text style={styles.label}>Nome</Text>
          <TextInput
            style={[styles.input, erros.nome ? styles.inputErro : null]}
            placeholder="Ex: Pedro"
            value={nome}
            onChangeText={setNome}
          />
          {erros.nome ? <Text style={styles.erro}>{erros.nome}</Text> : null}
        </View>

        <View style={styles.campo}>
          <Text style={styles.label}>Orçamento (€)</Text>
          <TextInput
            style={[styles.input, erros.orcamento ? styles.inputErro : null]}
            placeholder="Ex: 200"
            keyboardType="decimal-pad"
            value={orcamento}
            onChangeText={setOrcamento}
          />
          {erros.orcamento ? (
            <Text style={styles.erro}>{erros.orcamento}</Text>
          ) : null}
        </View>

        <AppButton titulo="Ver despesas" onPress={avancar} />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  ecra: {
    flex: 1,
    backgroundColor: cores.fundo,
  },
  container: {
    padding: espaco.grande,
    gap: espaco.medio,
  },
  campo: {
    gap: 6,
  },
  label: {
    fontSize: 15,
    fontWeight: 'bold',
    color: cores.texto,
  },
  input: {
    borderWidth: 1,
    borderColor: cores.borda,
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    color: cores.texto,
  },
  inputErro: {
    borderColor: cores.perigo,
  },
  erro: {
    color: cores.perigo,
    fontSize: 13,
  },
});
