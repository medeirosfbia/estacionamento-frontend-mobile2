import { useRouter } from "expo-router";
import { useState } from "react";
import { Alert, ScrollView, Text, TouchableOpacity, View } from "react-native";

import { CustomButton } from "../components/CustomButton";
import { CustomInput } from "../components/CustomInput";
import { authStyles as styles } from "../constants/styles";
import { registerUser } from "../lib/parking-api";

export default function RegisterScreen() {
  const router = useRouter();
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [confirmarSenha, setConfirmarSenha] = useState("");
  const [nomeErro, setNomeErro] = useState("");
  const [emailErro, setEmailErro] = useState("");
  const [senhaErro, setSenhaErro] = useState("");
  const [confirmarSenhaErro, setConfirmarSenhaErro] = useState("");
  const [apiErro, setApiErro] = useState("");
  const [loading, setLoading] = useState(false);

  const validateFields = () => {
    let isValid = true;
    setApiErro("");

    if (!nome.trim()) {
      setNomeErro("Informe o nome.");
      isValid = false;
    } else {
      setNomeErro("");
    }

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

    if (!confirmarSenha.trim()) {
      setConfirmarSenhaErro("Confirme a senha.");
      isValid = false;
    } else if (senha.trim() && confirmarSenha.trim() !== senha.trim()) {
      setConfirmarSenhaErro("As senhas nao conferem.");
      isValid = false;
    } else {
      setConfirmarSenhaErro("");
    }

    return isValid;
  };

  const handleRegister = async () => {
    if (!validateFields()) {
      Alert.alert("Campos obrigatorios", "Corrija os campos destacados para continuar.");
      return;
    }

    try {
      setLoading(true);

      await registerUser({
        nome: nome.trim(),
        email: email.trim(),
        senha: senha.trim(),
      });

      router.replace("/login");
    } catch (error) {
      const message = error instanceof Error ? error.message : "Nao foi possivel realizar o cadastro.";
      setApiErro(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
      <View style={styles.header}>
        <Text style={styles.tag}>Cadastro</Text>
        <Text style={styles.title}>Criar conta</Text>
        <Text style={styles.subtitle}>Use nome, email e senha para criar um usuario de acesso na API.</Text>
      </View>

      <View style={styles.card}>
        {!!apiErro && <Text style={styles.errorText}>{apiErro}</Text>}

        <CustomInput
          placeholder="Nome"
          value={nome}
          onChangeText={(text) => {
            setNome(text);
            if (nomeErro && text.trim()) {
              setNomeErro("");
            }
          }}
        />
        {!!nomeErro && <Text style={styles.errorText}>{nomeErro}</Text>}

        <CustomInput
          placeholder="Email"
          value={email}
          onChangeText={(text) => {
            setEmail(text);
            if (emailErro && text.trim()) {
              setEmailErro("");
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
          }}
          secureTextEntry
          autoCapitalize="none"
        />
        {!!senhaErro && <Text style={styles.errorText}>{senhaErro}</Text>}

        <CustomInput
          placeholder="Confirmar senha"
          value={confirmarSenha}
          onChangeText={(text) => {
            setConfirmarSenha(text);
            if (confirmarSenhaErro && text.trim()) {
              setConfirmarSenhaErro("");
            }
          }}
          secureTextEntry
          autoCapitalize="none"
        />
        {!!confirmarSenhaErro && <Text style={styles.errorText}>{confirmarSenhaErro}</Text>}

        <CustomButton title={loading ? "Cadastrando..." : "Criar cadastro"} onPress={handleRegister} disabled={loading} />

        <TouchableOpacity style={styles.footer} onPress={() => router.replace("/login")}>
          <Text style={styles.footerText}>
            Ja tem conta? <Text style={styles.footerLink}>Fazer login</Text>
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}