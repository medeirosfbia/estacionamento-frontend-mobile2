export type ParkingVehicle = {
  id: string;
  placa: string;
  ano: number;
  mensalidade: number;
  fk_proprietario: string;
};

export type ParkingVehicleInput = Omit<ParkingVehicle, "id" | "fk_proprietario">;

export type ParkingOwner = {
  id: string;
  nome: string;
  cpf: string;
  veiculos: ParkingVehicle[];
};

export type ParkingOwnerInput = Omit<ParkingOwner, "id" | "veiculos">;