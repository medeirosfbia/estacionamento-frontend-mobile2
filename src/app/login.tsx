import { useRouter } from "expo-router";
import { useState } from "react";
import { Alert, Text, View } from "react-native";

import { CustomButton } from "../components/CustomButton";
import { CustomInput } from "../components/CustomInput";
import { loginStyles as styles } from "../constants/styles";

export default function LoginScreen() {
  const router = useRouter();
  const [usuario, setUsuario] = useState("");
  const [senha, setSenha] = useState("");
  const [usuarioErro, setUsuarioErro] = useState("");
  const [senhaErro, setSenhaErro] = useState("");

  const validateFields = () => {
    let isValid = true;

    if (!usuario.trim()) {
      setUsuarioErro("Informe o usuario.");
      isValid = false;
    } else {
      setUsuarioErro("");
    }

    if (!senha.trim()) {
      setSenhaErro("Informe a senha.");
      isValid = false;
    } else {
      setSenhaErro("");
    }

    return isValid;
  };

  const handleLogin = () => {
    if (!validateFields()) {
      Alert.alert("Campos obrigatorios", "Corrija os campos destacados para continuar.");
      return;
    }

    router.replace("/menu");
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.tag}>Estacionamento</Text>
        <Text style={styles.title}>Painel de acesso</Text>
        <Text style={styles.subtitle}>Entrada para administrar proprietarios e veiculos em um unico fluxo.</Text>
      </View>

      <View style={styles.card}>
        <CustomInput
          placeholder="Usuario"
          value={usuario}
          onChangeText={(text) => {
            setUsuario(text);
            if (usuarioErro && text.trim()) {
              setUsuarioErro("");
            }
          }}
        />
        {!!usuarioErro && <Text style={styles.errorText}>{usuarioErro}</Text>}

        <CustomInput
          placeholder="Senha"
          value={senha}
          onChangeText={(text) => {
            setSenha(text);
            if (senhaErro && text.trim()) {
              setSenhaErro("");
            }
          }}
          secureTextEntry
        />
        {!!senhaErro && <Text style={styles.errorText}>{senhaErro}</Text>}

        <CustomButton title="Entrar na gestao" onPress={handleLogin} />
      </View>
    </View>
  );
}
