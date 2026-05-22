import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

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

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#F8FAFC",
    borderRadius: 16,
    marginTop: 12,
    padding: 14,
  },
  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  plate: {
    color: "#0F172A",
    fontSize: 15,
    fontWeight: "800",
  },
  model: {
    color: "#475569",
    fontSize: 14,
    marginTop: 4,
  },
  year: {
    color: "#1D4ED8",
    fontSize: 14,
    fontWeight: "800",
  },
  color: {
    color: "#475569",
    fontSize: 13,
    marginTop: 6,
  },
  actionsRow: {
    flexDirection: "row",
    marginTop: 12,
  },
  actionButton: {
    alignItems: "center",
    borderRadius: 12,
    flex: 1,
    justifyContent: "center",
    paddingVertical: 10,
  },
  editButton: {
    backgroundColor: "#334155",
    marginRight: 10,
  },
  deleteButton: {
    backgroundColor: "#DC2626",
  },
  actionText: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "700",
  },
});