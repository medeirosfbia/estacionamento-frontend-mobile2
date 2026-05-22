import { useRouter } from "expo-router";
import { useState } from "react";
import { Alert, StyleSheet, Text, View } from "react-native";

import { CustomButton } from "../components/CustomButton";
import { CustomInput } from "../components/CustomInput";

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

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 24,
  },
  header: {
    marginBottom: 22,
  },
  tag: {
    color: "#1D4ED8",
    fontSize: 13,
    fontWeight: "800",
    letterSpacing: 1,
    textTransform: "uppercase",
  },
  title: {
    color: "#0F172A",
    fontSize: 30,
    fontWeight: "900",
    marginTop: 8,
  },
  subtitle: {
    color: "#475569",
    fontSize: 15,
    lineHeight: 22,
    marginTop: 10,
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderColor: "#E2E8F0",
    borderRadius: 22,
    borderWidth: 1,
    elevation: 3,
    padding: 20,
    shadowColor: "#0F172A",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.08,
    shadowRadius: 18,
  },
  errorText: {
    color: "#B91C1C",
    fontSize: 13,
    fontWeight: "600",
    marginTop: 6,
    marginLeft: 4,
  },
});