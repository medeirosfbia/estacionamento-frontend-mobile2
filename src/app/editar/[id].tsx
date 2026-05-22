import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { Alert, Platform, ScrollView, Text, View } from "react-native";

import { CustomButton } from "../../components/CustomButton";
import { CustomInput } from "../../components/CustomInput";
import { ParkingVehicleCard } from "../../components/ParkingVehicleCard";
import { editarStyles as styles } from "../../constants/styles";
import { useParkingContext } from "../../contexts/ParkingContext";

export default function EditParkingOwnerScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ id?: string | string[] }>();
  const { owners, updateOwner, addVehicle, updateVehicle, deleteVehicle, loading } = useParkingContext();

  const ownerId = Array.isArray(params.id) ? params.id[0] : params.id;
  const owner = owners.find((currentOwner) => currentOwner.id === ownerId);

  const [nome, setNome] = useState("");
  const [cpf, setCpf] = useState("");
  const [nomeErro, setNomeErro] = useState("");
  const [cpfErro, setCpfErro] = useState("");

  const [placa, setPlaca] = useState("");
  const [ano, setAno] = useState("");
  const [mensalidade, setMensalidade] = useState("");
  const [vehicleEditingId, setVehicleEditingId] = useState<string | null>(null);
  const [vehicleErro, setVehicleErro] = useState("");

  useEffect(() => {
    if (owner) {
      setNome(owner.nome);
      setCpf(owner.cpf);
    }
  }, [owner]);

  if (loading) {
    return (
      <View style={styles.container}>
        <View style={styles.card}>
          <Text style={styles.title}>Carregando proprietario</Text>
          <Text style={styles.subtitle}>Aguarde enquanto os dados sao sincronizados.</Text>
        </View>
      </View>
    );
  }

  if (!ownerId || !owner) {
    return (
      <View style={styles.container}>
        <View style={styles.card}>
          <Text style={styles.title}>Proprietario nao encontrado</Text>
          <Text style={styles.subtitle}>O registro solicitado nao existe mais na base local.</Text>
          <CustomButton title="Voltar para a lista" onPress={() => router.replace("/lista")} />
        </View>
      </View>
    );
  }

  const clearVehicleForm = () => {
    setPlaca("");
    setAno("");
    setMensalidade("");
    setVehicleEditingId(null);
    setVehicleErro("");
  };

  const validateOwnerFields = () => {
    let isValid = true;

    if (!nome.trim()) {
      setNomeErro("Informe o nome do proprietario.");
      isValid = false;
    } else {
      setNomeErro("");
    }

    if (!cpf.trim()) {
      setCpfErro("Informe o CPF.");
      isValid = false;
    } else {
      setCpfErro("");
    }

    return isValid;
  };

  const validateVehicleFields = () => {
    const placaTrim = placa.trim();
    const anoTrim = ano.trim();
    const mensalidadeTrim = mensalidade.trim();
    const hasVehicleDraft = [placaTrim, anoTrim, mensalidadeTrim].some(Boolean);
    const anoNumber = Number(anoTrim);
    const mensalidadeNumber = Number(mensalidadeTrim);

    if (!hasVehicleDraft) {
      setVehicleErro("");
      return false;
    }

    if (!placaTrim || !anoTrim || !mensalidadeTrim) {
      setVehicleErro("Preencha placa, ano e mensalidade do veiculo ou cancele a edicao.");
      return false;
    }

    if (Number.isNaN(anoNumber)) {
      setVehicleErro("Ano invalido. Use apenas numeros.");
      return false;
    }

    if (Number.isNaN(mensalidadeNumber)) {
      setVehicleErro("Mensalidade invalida. Use apenas numeros.");
      return false;
    }

    setVehicleErro("");
    return true;
  };

  const handleUpdateOwner = async () => {
    if (!validateOwnerFields()) {
      Alert.alert("Campos obrigatorios", "Corrija os campos destacados para continuar.");
      return;
    }

    await updateOwner(owner.id, {
      nome: nome.trim(),
      cpf: cpf.trim(),
    });

    Alert.alert("Sucesso", "Proprietario atualizado com sucesso.");
  };

  const handleSaveVehicle = async () => {
    if (!validateVehicleFields()) {
      if (vehicleErro) {
        Alert.alert("Campos do veiculo", vehicleErro);
      }
      return;
    }

    const vehiclePayload = {
      placa: placa.trim(),
      ano: Number(ano.trim()),
      mensalidade: Number(mensalidade.trim()),
    };

    if (vehicleEditingId) {
      await updateVehicle(owner.id, vehicleEditingId, vehiclePayload);
    } else {
      await addVehicle(owner.id, vehiclePayload);
    }

    clearVehicleForm();
    Alert.alert("Sucesso", vehicleEditingId ? "Veiculo atualizado." : "Veiculo cadastrado.");
  };

  const startVehicleEdit = (vehicleId: string) => {
    const vehicle = owner.veiculos.find((currentVehicle) => currentVehicle.id === vehicleId);

    if (!vehicle) {
      return;
    }

    setVehicleEditingId(vehicle.id);
    setPlaca(vehicle.placa);
    setAno(String(vehicle.ano));
    setMensalidade(String(vehicle.mensalidade));
    setVehicleErro("");
  };

  const handleDeleteVehicle = (vehicleId: string) => {
    if (Platform.OS === "web" && typeof window !== "undefined") {
      const confirmed = window.confirm("Deseja excluir este veiculo do proprietario?");

      if (confirmed) {
        deleteVehicle(owner.id, vehicleId);
      }

      return;
    }

    Alert.alert("Remover veiculo", "Deseja excluir este veiculo do proprietario?", [
      { text: "Cancelar", style: "cancel" },
      {
        text: "Excluir",
        style: "destructive",
        onPress: () => deleteVehicle(owner.id, vehicleId),
      },
    ]);
  };

  return (
    <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
      <View style={styles.header}>
        <Text style={styles.tag}>Edição</Text>
        <Text style={styles.title}>Editar proprietario</Text>
        <Text style={styles.subtitle}>Atualize apenas os campos reais do banco: nome, CPF e os dados do veiculo.</Text>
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

        <CustomButton title="Salvar alteracoes" onPress={handleUpdateOwner} />
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Veiculos</Text>
        <Text style={styles.sectionSubtitle}>Campos existentes no banco: placa, ano, mensalidade e fk_proprietario do proprietário atual.</Text>

        <CustomInput placeholder="Placa" value={placa} onChangeText={setPlaca} />
        <CustomInput placeholder="Ano" value={ano} onChangeText={setAno} keyboardType="number-pad" />
        <CustomInput placeholder="Mensalidade" value={mensalidade} onChangeText={setMensalidade} keyboardType="number-pad" />
        {!!vehicleErro && <Text style={styles.errorText}>{vehicleErro}</Text>}

        <CustomButton
          title={vehicleEditingId ? "Atualizar veiculo" : "Cadastrar veiculo"}
          onPress={handleSaveVehicle}
        />

        {vehicleEditingId && <CustomButton title="Cancelar edicao do veiculo" onPress={clearVehicleForm} />}

        {owner.veiculos.length > 0 ? (
          <View style={styles.vehicleList}>
            {owner.veiculos.map((vehicle) => (
              <ParkingVehicleCard
                key={vehicle.id}
                vehicle={vehicle}
                onEdit={() => startVehicleEdit(vehicle.id)}
                onDelete={() => handleDeleteVehicle(vehicle.id)}
              />
            ))}
          </View>
        ) : (
          <Text style={styles.emptyText}>Nenhum veiculo cadastrado para este proprietario.</Text>
        )}
      </View>

      <View style={styles.card}>
        <CustomButton title="Voltar para a lista" onPress={() => router.replace("/lista")} />
      </View>
    </ScrollView>
  );
}

