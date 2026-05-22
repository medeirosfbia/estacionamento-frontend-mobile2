import { useRouter } from "expo-router";
import { useState } from "react";
import { Alert, Text, TouchableOpacity, View } from "react-native";

import { CustomButton } from "../components/CustomButton";
import { CustomInput } from "../components/CustomInput";
import { authStyles as styles } from "../constants/styles";
import { useAuth } from "../contexts/AuthContext";

export default function LoginScreen() {
  const router = useRouter();
  const { signIn } = useAuth();
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [emailErro, setEmailErro] = useState("");
  const [senhaErro, setSenhaErro] = useState("");
  const [apiErro, setApiErro] = useState("");
  const [loading, setLoading] = useState(false);

  const validateFields = () => {
    let isValid = true;
    setApiErro("");

    if (!email.trim()) {
      setEmailErro("Informe o email.");
      isValid = false;
    } else {
      setEmailErro("");
    }

    if (!senha.trim()) {
      setSenhaErro("Informe a senha.");
      isValid = false;
    } else {
      setSenhaErro("");
    }

    return isValid;
  };

  const handleLogin = async () => {
    if (!validateFields()) {
      Alert.alert("Campos obrigatorios", "Corrija os campos destacados para continuar.");
      return;
    }

    try {
      setLoading(true);

      await signIn({
        email: email.trim(),
        senha: senha.trim(),
      });

      router.replace("/menu");
    } catch (error) {
      const message = error instanceof Error ? error.message : "Nao foi possivel realizar o login.";
      setApiErro(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.tag}>Estacionamento</Text>
        <Text style={styles.title}>Painel de acesso</Text>
        <Text style={styles.subtitle}>Entre com email e senha para administrar proprietarios e veiculos em um unico fluxo.</Text>
      </View>

      <View style={styles.card}>
        {!!apiErro && <Text style={styles.errorText}>{apiErro}</Text>}

        <CustomInput
          placeholder="Email"
          value={email}
          onChangeText={(text) => {
            setEmail(text);
            if (emailErro && text.trim()) {
              setEmailErro("");
            }
            if (apiErro) {
              setApiErro("");
            }
          }}
          keyboardType="email-address"
          autoCapitalize="none"
        />
        {!!emailErro && <Text style={styles.errorText}>{emailErro}</Text>}

        <CustomInput
          placeholder="Senha"
          value={senha}
          onChangeText={(text) => {
            setSenha(text);
            if (senhaErro && text.trim()) {
              setSenhaErro("");
            }
            if (apiErro) {
              setApiErro("");
            }
          }}
          secureTextEntry
          autoCapitalize="none"
        />
        {!!senhaErro && <Text style={styles.errorText}>{senhaErro}</Text>}

        <CustomButton title={loading ? "Entrando..." : "Entrar"} onPress={handleLogin} disabled={loading} />

        <TouchableOpacity style={styles.footer} onPress={() => router.push("/registro")}>
          <Text style={styles.footerText}>
            Nao tem conta? <Text style={styles.footerLink}>Criar cadastro</Text>
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
