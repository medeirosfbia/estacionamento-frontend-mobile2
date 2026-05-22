import { useRouter } from "expo-router";
import { Alert, FlatList, Platform, StyleSheet, Text, View } from "react-native";

import { CustomButton } from "../components/CustomButton";
import { ParkingOwnerCard } from "../components/ParkingOwnerCard";
import { useParkingContext } from "../contexts/ParkingContext";

export default function ListaScreen() {
  const router = useRouter();
  const { owners, deleteOwner, loading } = useParkingContext();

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
          data={owners}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <ParkingOwnerCard
              owner={item}
              onEdit={() => router.push(`/editar/${item.id}`)}
              onDelete={() => handleDelete(item.id)}
            />
          )}
          ListEmptyComponent={<Text style={styles.emptyText}>Nenhum proprietario cadastrado ainda.</Text>}
          contentContainerStyle={owners.length === 0 ? styles.emptyContainer : styles.listContent}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  header: {
    marginBottom: 18,
  },
  headerButtons: {
    marginTop: 10,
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
    fontSize: 26,
    fontWeight: "900",
    marginTop: 8,
  },
  subtitle: {
    color: "#475569",
    fontSize: 15,
    lineHeight: 22,
    marginTop: 8,
  },
  listContent: {
    paddingBottom: 24,
  },
  emptyContainer: {
    alignItems: "center",
    flexGrow: 1,
    justifyContent: "center",
    paddingBottom: 60,
  },
  loadingBox: {
    alignItems: "center",
    flex: 1,
    justifyContent: "center",
  },
  emptyText: {
    color: "#64748B",
    fontSize: 16,
    textAlign: "center",
  },
});