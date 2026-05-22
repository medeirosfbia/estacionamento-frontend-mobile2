import { useRouter } from "expo-router";
import { Text, View } from "react-native";

import { CustomButton } from "../components/CustomButton";
import { menuStyles as styles } from "../constants/styles";
import { useAuth } from "../contexts/AuthContext";
import { useParkingContext } from "../contexts/ParkingContext";

export default function MenuScreen() {
  const router = useRouter();
  const { signOut } = useAuth();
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
        <CustomButton
          title="Sair"
          onPress={async () => {
            await signOut();
            router.replace("/login");
          }}
        />
      </View>
    </View>
  );
}
