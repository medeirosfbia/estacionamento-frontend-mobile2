import { ParkingOwner, ParkingOwnerInput, ParkingVehicleInput } from "../types/Parking";
import { AuthLoginInput, AuthRegisterInput, AuthSession, AuthUser } from "../types/Usuario";

const API_BASE =
  (process.env.API_BASE_URL as string) || (process.env.EXPO_PUBLIC_API_BASE_URL as string) || "http://localhost:3000";

class ApiError extends Error {
  status: number;

  constructor(status: number, message: string) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

async function fetchJson(path: string, options?: RequestInit) {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });

  if (!res.ok) {
    const text = await res.text();
    let message = text;

    try {
      const payload = JSON.parse(text);

      if (payload?.message) {
        message = String(payload.message);
      }
    } catch {
      // Keep the raw response body when it is not JSON.
    }

    throw new ApiError(res.status, message || `API error ${res.status}`);
  }

  return res.json();
}

async function fetchJsonWithFallback(paths: string[], path: string, options?: RequestInit) {
  let lastError: Error | undefined;

  for (const basePath of paths) {
    try {
      return await fetchJson(`${basePath}${path}`, options);
    } catch (error) {
      lastError = error instanceof Error ? error : new Error(String(error));

      if (!(error instanceof ApiError) || error.status !== 404) {
        throw error;
      }
    }
  }

  throw lastError ?? new Error("API error 404");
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

function normalizeAuthUser(response: any): AuthUser | undefined {
  return response?.usuario ?? response?.user ?? response ?? undefined;
}

function normalizeAuthToken(response: any): string | undefined {
  return response?.token ?? response?.accessToken ?? response?.usuario?.token ?? response?.user?.token;
}

export async function loginUser(credentials: AuthLoginInput): Promise<AuthSession> {
  const response = await fetchJsonWithFallback(["/usuario", "/usuarios"], "/login", {
    method: "POST",
    body: JSON.stringify(credentials),
  });

  const token = normalizeAuthToken(response);

  if (!token) {
    throw new Error("A API de login precisa retornar um token.");
  }

  return {
    token,
    user: normalizeAuthUser(response),
  };
}

export async function registerUser(user: AuthRegisterInput): Promise<AuthUser> {
  const response = await fetchJsonWithFallback(["/usuario", "/usuarios"], "/register", {
    method: "POST",
    body: JSON.stringify(user),
  });

  return response.usuario ?? response;
}