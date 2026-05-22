import { useRouter } from "expo-router";
import { useState } from "react";
import { Alert, FlatList, Platform, Text, View } from "react-native";

import { CustomButton } from "../components/CustomButton";
import { CustomInput } from "../components/CustomInput";
import { ParkingOwnerCard } from "../components/ParkingOwnerCard";
import { listaStyles as styles } from "../constants/styles";
import { useParkingContext } from "../contexts/ParkingContext";

export default function ListaScreen() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const { owners, deleteOwner, loading } = useParkingContext();

  const queryLower = query.trim().toLowerCase();
  const filteredOwners = owners.filter((owner) => {
    if (!queryLower) return true;

    const nameMatch = owner.nome.toLowerCase().includes(queryLower);
    const plateMatch = owner.veiculos.some((v) => v.placa.toLowerCase().includes(queryLower));

    return nameMatch || plateMatch;
  });

  const handleDelete = (id: string) => {
    if (Platform.OS === "web" && typeof window !== "undefined") {
      const confirmed = window.confirm("Deseja excluir este proprietario?");

      if (confirmed) {
        deleteOwner(id);
      }

      return;
    }

    Alert.alert("Confirmar exclusao", "Deseja excluir este proprietario?", [
      { text: "Cancelar", style: "cancel" },
      {
        text: "Excluir",
        style: "destructive",
        onPress: () => deleteOwner(id),
      },
    ]);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.tag}>Listagem</Text>
          <Text style={styles.title}>Proprietarios e veiculos</Text>
          <Text style={styles.subtitle}>Visualize os dados cadastrados, edite o proprietario ou gerencie os veiculos.</Text>
        </View>

        <View style={{ marginTop: 12 }}>
          <CustomInput placeholder="Buscar por nome ou placa" value={query} onChangeText={setQuery} />
        </View>

        <View style={styles.headerButtons}>
          <CustomButton title="Novo proprietario" onPress={() => router.push("/cadastro")} />
          <CustomButton title="Voltar ao menu" onPress={() => router.push("/menu")} />
        </View>
      </View>

      {loading ? (
        <View style={styles.loadingBox}>
          <Text style={styles.emptyText}>Carregando proprietarios...</Text>
        </View>
      ) : (
        <FlatList
          data={filteredOwners}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <ParkingOwnerCard
              owner={item}
              onEdit={() => router.push(`/editar/${item.id}`)}
              onDelete={() => handleDelete(item.id)}
            />
          )}
          ListEmptyComponent={
            <Text style={styles.emptyText}>
              {owners.length === 0 ? "Nenhum proprietario cadastrado ainda." : `Nenhum resultado para "${query}".`}
            </Text>
          }
          contentContainerStyle={owners.length === 0 ? styles.emptyContainer : styles.listContent}
        />
      )}
    </View>
  );
}
