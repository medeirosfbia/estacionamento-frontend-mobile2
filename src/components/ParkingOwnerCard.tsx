import { Text, TouchableOpacity, View } from "react-native";

import { parkingOwnerCardStyles as styles } from "../constants/styles";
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
