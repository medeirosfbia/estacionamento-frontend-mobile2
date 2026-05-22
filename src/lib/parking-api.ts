import { ParkingOwner, ParkingOwnerInput, ParkingVehicleInput } from "../types/Parking";

const API_BASE =
  (process.env.API_BASE_URL as string) || (process.env.EXPO_PUBLIC_API_BASE_URL as string) || "http://localhost:3000";

async function fetchJson(path: string, options?: RequestInit) {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`API error ${res.status}: ${text}`);
  }

  return res.json();
}

function mapOwner(raw: any, vehicles: any[]): ParkingOwner {
  const id = raw.id ?? raw.id_proprietario ?? String(raw.id_proprietario ?? raw.id ?? "");

  const ownerVehicles = (vehicles || [])
    .filter((v) => String(v.fk_proprietario) === String(raw.id ?? raw.id_proprietario))
    .map((v) => ({
      id: v.id ?? v.id_veiculo ?? String(v.id_veiculo ?? v.id ?? ""),
      placa: v.placa,
      ano: Number(v.ano) || 0,
      mensalidade: Number(v.mensalidade) || 0,
      fk_proprietario: String(v.fk_proprietario ?? ""),
    }));

  return {
    id: String(id),
    nome: raw.nome ?? "",
    cpf: raw.cpf ?? raw.documento ?? "",
    veiculos: ownerVehicles,
  };
}

export async function listOwners(): Promise<ParkingOwner[]> {
  const [ownersRaw, vehiclesRaw] = await Promise.all([fetchJson("/proprietario"), fetchJson("/veiculo")]);

  return (ownersRaw || []).map((o: any) => mapOwner(o, vehiclesRaw || []));
}

export async function getOwnerById(id: string) {
  const ownerRaw = await fetchJson(`/proprietario/${id}`);
  const vehiclesRaw = await fetchJson(`/veiculo`);

  if (!ownerRaw) return undefined;

  return mapOwner(ownerRaw, vehiclesRaw || []);
}

export async function createOwner(owner: ParkingOwnerInput, initialVehicles: ParkingVehicleInput[] = []): Promise<ParkingOwner | undefined> {
  const payload: any = { nome: owner.nome, cpf: owner.cpf };

  await fetchJson(`/proprietario`, { method: "POST", body: JSON.stringify(payload) });

  // Try to find the created owner by nome and CPF
  const owners = await listOwners();
  const created = owners.find((o: ParkingOwner) => o.nome === owner.nome && (owner.cpf ? o.cpf === owner.cpf : true));

  if (created && initialVehicles.length > 0) {
    for (const v of initialVehicles) {
      await addVehicle(created.id, v);
    }
  }

  return created;
}

export async function updateOwner(id: string, owner: ParkingOwnerInput): Promise<ParkingOwner | undefined> {
  const payload: any = { nome: owner.nome, cpf: owner.cpf };
  await fetchJson(`/proprietario/${id}`, { method: "PUT", body: JSON.stringify(payload) });
  return getOwnerById(id);
}

export async function deleteOwner(id: string) {
  await fetchJson(`/proprietario/${id}`, { method: "DELETE" });
}

export async function addVehicle(ownerId: string, vehicle: ParkingVehicleInput): Promise<ParkingOwner | undefined> {
  const payload: any = { placa: vehicle.placa, ano: vehicle.ano, mensalidade: vehicle.mensalidade, fk_proprietario: ownerId };
  await fetchJson(`/veiculo`, { method: "POST", body: JSON.stringify(payload) });
  return getOwnerById(ownerId);
}

export async function updateVehicle(ownerId: string, vehicleId: string, vehicle: ParkingVehicleInput): Promise<ParkingOwner | undefined> {
  const payload: any = { placa: vehicle.placa, ano: vehicle.ano, mensalidade: vehicle.mensalidade, fk_proprietario: ownerId };
  await fetchJson(`/veiculo/${vehicleId}`, { method: "PUT", body: JSON.stringify(payload) });
  return getOwnerById(ownerId);
}

export async function deleteVehicle(ownerId: string, vehicleId: string): Promise<ParkingOwner | undefined> {
  await fetchJson(`/veiculo/${vehicleId}`, { method: "DELETE" });
  return getOwnerById(ownerId);
}