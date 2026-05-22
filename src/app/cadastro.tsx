import { useRouter } from "expo-router";
import { useState } from "react";
import { Alert, ScrollView, StyleSheet, Text, View } from "react-native";

import { CustomButton } from "../components/CustomButton";
import { CustomInput } from "../components/CustomInput";
import { useParkingContext } from "../contexts/ParkingContext";

export default function CadastroScreen() {
  const router = useRouter();
  const { createOwner } = useParkingContext();

  const [nome, setNome] = useState("");
  const [cpf, setCpf] = useState("");
  const [placa, setPlaca] = useState("");
  const [ano, setAno] = useState("");
  const [mensalidade, setMensalidade] = useState("");

  const [nomeErro, setNomeErro] = useState("");
  const [cpfErro, setCpfErro] = useState("");
  const [veiculoErro, setVeiculoErro] = useState("");

  const clearForm = () => {
    setNome("");
    setCpf("");
    setPlaca("");
    setAno("");
    setMensalidade("");
    setNomeErro("");
    setCpfErro("");
    setVeiculoErro("");
  };

  const validateFields = () => {
    const nomeTrim = nome.trim();
    const cpfTrim = cpf.trim();
    const placaTrim = placa.trim();
    const anoTrim = ano.trim();
    const mensalidadeTrim = mensalidade.trim();
    const hasVehicleDraft = [placaTrim, anoTrim, mensalidadeTrim].some(Boolean);
    const anoNumber = Number(anoTrim);
    const mensalidadeNumber = Number(mensalidadeTrim);

    let isValid = true;

    if (!nomeTrim) {
      setNomeErro("Informe o nome do proprietario.");
      isValid = false;
    } else {
      setNomeErro("");
    }

    if (!cpfTrim) {
      setCpfErro("Informe o CPF.");
      isValid = false;
    } else {
      setCpfErro("");
    }

    if (hasVehicleDraft) {
      if (!placaTrim || !anoTrim || !mensalidadeTrim) {
        setVeiculoErro("Preencha placa, ano e mensalidade do veiculo ou deixe em branco.");
        isValid = false;
      } else if (Number.isNaN(anoNumber)) {
        setVeiculoErro("Ano invalido. Use apenas numeros.");
        isValid = false;
      } else if (Number.isNaN(mensalidadeNumber)) {
        setVeiculoErro("Mensalidade invalida. Use apenas numeros.");
        isValid = false;
      } else {
        setVeiculoErro("");
      }
    } else {
      setVeiculoErro("");
    }

    return isValid;
  };

  const handleSave = async () => {
    if (!validateFields()) {
      Alert.alert("Campos obrigatorios", "Corrija os campos destacados para continuar.");
      return;
    }

    const hasVehicleDraft = [placa.trim(), ano.trim(), mensalidade.trim()].some(Boolean);
    const createdOwner = await createOwner(
      {
        nome: nome.trim(),
        cpf: cpf.trim(),
      },
      hasVehicleDraft
        ? [
            {
              placa: placa.trim(),
              ano: Number(ano.trim()),
              mensalidade: Number(mensalidade.trim()),
            },
          ]
        : [],
    );

    if (!createdOwner) {
      Alert.alert("Erro", "Nao foi possivel criar o proprietario.");
      return;
    }

    clearForm();
    Alert.alert("Sucesso", "Proprietario cadastrado com sucesso.", [
      {
        text: "Continuar",
        onPress: () => router.replace(`/editar/${createdOwner.id}`),
      },
    ]);
  };

  return (
    <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
      <View style={styles.header}>
        <Text style={styles.tag}>Cadastro</Text>
        <Text style={styles.title}>Novo proprietario</Text>
        <Text style={styles.subtitle}>Cadastre apenas os campos que existem no banco: nome, CPF e, se quiser, o primeiro veiculo.</Text>
      </View>

      <View style={styles.card}>
        <CustomInput
          placeholder="Nome do proprietario"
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
          placeholder="CPF"
          value={cpf}
          onChangeText={(text) => {
            setCpf(text);
            if (cpfErro && text.trim()) {
              setCpfErro("");
            }
          }}
        />
        {!!cpfErro && <Text style={styles.errorText}>{cpfErro}</Text>}

        <Text style={styles.sectionTitle}>Veiculo inicial</Text>
        <Text style={styles.sectionSubtitle}>Campos reais do banco: placa, ano, mensalidade e fk_proprietario (vinculado automaticamente ao proprietário).</Text>

        <CustomInput placeholder="Placa" value={placa} onChangeText={setPlaca} />
        <CustomInput placeholder="Ano" value={ano} onChangeText={setAno} keyboardType="number-pad" />
        <CustomInput placeholder="Mensalidade" value={mensalidade} onChangeText={setMensalidade} keyboardType="number-pad" />
        {!!veiculoErro && <Text style={styles.errorText}>{veiculoErro}</Text>}

        <CustomButton title="Salvar proprietario" onPress={handleSave} />
        <CustomButton
          title="Voltar"
          onPress={() => {
            if (router.canGoBack()) {
              router.back();
              return;
            }

            router.replace("/menu");
          }}
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 24,
    paddingBottom: 32,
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
    fontSize: 28,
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
  sectionTitle: {
    color: "#0F172A",
    fontSize: 16,
    fontWeight: "800",
    marginTop: 16,
  },
  sectionSubtitle: {
    color: "#64748B",
    fontSize: 13,
    lineHeight: 18,
    marginTop: 4,
  },
  errorText: {
    color: "#B91C1C",
    fontSize: 13,
    fontWeight: "600",
    marginTop: 6,
    marginLeft: 4,
  },
});
