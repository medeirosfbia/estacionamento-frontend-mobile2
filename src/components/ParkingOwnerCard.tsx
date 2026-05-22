import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

import { ParkingOwner } from "../types/Parking";

type ParkingOwnerCardProps = {
  owner: ParkingOwner;
  onEdit: () => void;
  onDelete: () => void;
};

export function ParkingOwnerCard({ owner, onEdit, onDelete }: ParkingOwnerCardProps) {
  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <View style={styles.titleBlock}>
          <Text style={styles.title}>{owner.nome}</Text>
          <Text style={styles.subtitle}>{owner.cpf}</Text>
        </View>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{owner.veiculos.length} veiculo(s)</Text>
        </View>
      </View>

      <View style={styles.detailsRow}>
        <View style={styles.detailBox}>
          <Text style={styles.detailLabel}>CPF</Text>
          <Text style={styles.detailValue}>{owner.cpf}</Text>
        </View>

        <View style={styles.detailBox}>
          <Text style={styles.detailLabel}>Veiculos</Text>
          <Text style={styles.detailValue}>{owner.veiculos.length}</Text>
        </View>
      </View>

      <Text style={styles.sectionLabel}>Veiculos</Text>
      {owner.veiculos.length > 0 ? (
        <View style={styles.vehicleList}>
          {owner.veiculos.map((vehicle) => (
            <View key={vehicle.id} style={styles.vehicleItem}>
              <Text style={styles.vehiclePlate}>{vehicle.placa}</Text>
              <Text style={styles.vehicleInfo}>Ano: {vehicle.ano}</Text>
              <Text style={styles.vehicleInfo}>Mensalidade: R$ {vehicle.mensalidade.toFixed(2)}</Text>
            </View>
          ))}
        </View>
      ) : (
        <Text style={styles.emptyVehicles}>Nenhum veiculo cadastrado.</Text>
      )}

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
    backgroundColor: "#FFFFFF",
    borderColor: "#E2E8F0",
    borderRadius: 20,
    borderWidth: 1,
    elevation: 2,
    marginBottom: 14,
    padding: 16,
    shadowColor: "#0F172A",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.06,
    shadowRadius: 14,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  titleBlock: {
    flex: 1,
    paddingRight: 10,
  },
  title: {
    color: "#0F172A",
    fontSize: 18,
    fontWeight: "800",
  },
  subtitle: {
    color: "#64748B",
    fontSize: 13,
    marginTop: 4,
  },
  badge: {
    backgroundColor: "#DBEAFE",
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  badgeText: {
    color: "#1D4ED8",
    fontSize: 12,
    fontWeight: "700",
  },
  detailsRow: {
    flexDirection: "row",
    marginTop: 14,
  },
  detailBox: {
    backgroundColor: "#F8FAFC",
    borderRadius: 14,
    flex: 1,
    marginRight: 12,
    padding: 12,
  },
  detailLabel: {
    color: "#64748B",
    fontSize: 12,
    fontWeight: "700",
    letterSpacing: 0.4,
    textTransform: "uppercase",
  },
  detailValue: {
    color: "#0F172A",
    fontSize: 15,
    fontWeight: "700",
    marginTop: 4,
  },
  sectionLabel: {
    color: "#0F172A",
    fontSize: 13,
    fontWeight: "800",
    letterSpacing: 0.5,
    marginTop: 14,
    textTransform: "uppercase",
  },
  vehicleList: {
    marginTop: 10,
  },
  vehicleItem: {
    backgroundColor: "#F8FAFC",
    borderRadius: 14,
    marginBottom: 10,
    padding: 12,
  },
  vehiclePlate: {
    color: "#0F172A",
    fontSize: 15,
    fontWeight: "800",
  },
  vehicleInfo: {
    color: "#475569",
    fontSize: 13,
    marginTop: 3,
  },
  emptyVehicles: {
    color: "#64748B",
    fontSize: 14,
    marginTop: 10,
  },
  notes: {
    color: "#475569",
    fontSize: 14,
    lineHeight: 20,
    marginTop: 10,
  },
  actionsRow: {
    flexDirection: "row",
    marginTop: 16,
  },
  actionButton: {
    alignItems: "center",
    borderRadius: 12,
    flex: 1,
    justifyContent: "center",
    paddingVertical: 12,
  },
  editButton: {
    backgroundColor: "#0F766E",
    marginRight: 12,
  },
  deleteButton: {
    backgroundColor: "#DC2626",
  },
  actionText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "700",
  },
});