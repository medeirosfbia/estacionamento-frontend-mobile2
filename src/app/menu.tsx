import { useRouter } from "expo-router";
import { StyleSheet, Text, View } from "react-native";

import { CustomButton } from "../components/CustomButton";
import { useParkingContext } from "../contexts/ParkingContext";

export default function MenuScreen() {
  const router = useRouter();
  const { owners } = useParkingContext();

  const totalVehicles = owners.reduce((total, owner) => total + owner.veiculos.length, 0);
  const ownersWithVehicle = owners.filter((owner) => owner.veiculos.length > 0).length;

  return (
    <View style={styles.container}>
      <View style={styles.hero}>
        <Text style={styles.tag}>Controle central</Text>
        <Text style={styles.title}>Gerenciador de estacionamento</Text>
          <Text style={styles.subtitle}>Acompanhe proprietarios e veiculos vinculados a cada cadastro.</Text>
      </View>

      <View style={styles.statsRow}>
        <View style={styles.statCard}>
          <Text style={styles.statValue}>{owners.length}</Text>
          <Text style={styles.statLabel}>Proprietarios</Text>
        </View>

        <View style={styles.statCard}>
          <Text style={styles.statValue}>{totalVehicles}</Text>
          <Text style={styles.statLabel}>Veiculos</Text>
        </View>

        <View style={styles.statCard}>
          <Text style={styles.statValue}>{ownersWithVehicle}</Text>
          <Text style={styles.statLabel}>Com veiculo</Text>
        </View>
      </View>

      <View style={styles.card}>
        <CustomButton title="Cadastrar proprietario" onPress={() => router.push("/cadastro")} />
        <CustomButton title="Gerenciar proprietarios" onPress={() => router.push("/lista")} />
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
  hero: {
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
  statsRow: {
    flexDirection: "row",
    marginBottom: 18,
  },
  statCard: {
    backgroundColor: "#FFFFFF",
    borderColor: "#E2E8F0",
    borderRadius: 18,
    borderWidth: 1,
    flex: 1,
    marginRight: 12,
    padding: 14,
  },
  statValue: {
    color: "#0F172A",
    fontSize: 22,
    fontWeight: "900",
  },
  statLabel: {
    color: "#64748B",
    fontSize: 12,
    fontWeight: "700",
    marginTop: 4,
    textTransform: "uppercase",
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
});