import { Text, TouchableOpacity, View } from "react-native";

import { parkingVehicleCardStyles as styles } from "../constants/styles";
import { ParkingVehicle } from "../types/Parking";

type ParkingVehicleCardProps = {
  vehicle: ParkingVehicle;
  onEdit: () => void;
  onDelete: () => void;
};

export function ParkingVehicleCard({ vehicle, onEdit, onDelete }: ParkingVehicleCardProps) {
  return (
    <View style={styles.card}>
      <View style={styles.topRow}>
        <View>
          <Text style={styles.plate}>{vehicle.placa}</Text>
          <Text style={styles.model}>Ano: {vehicle.ano}</Text>
        </View>

        <Text style={styles.year}>R$ {vehicle.mensalidade.toFixed(2)}</Text>
      </View>

      <Text style={styles.color}>Proprietario ID: {vehicle.fk_proprietario}</Text>

      <View style={styles.actionsRow}>
        <TouchableOpacity style={[styles.actionButton, styles.editButton]} activeOpacity={0.85} onPress={onEdit}>
          <Text style={styles.actionText}>Editar</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.actionButton, styles.deleteButton]} activeOpacity={0.85} onPress={onDelete}>
          <Text style={styles.actionText}>Excluir</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
