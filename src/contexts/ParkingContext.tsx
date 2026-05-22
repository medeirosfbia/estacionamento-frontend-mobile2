import { createContext, ReactNode, useContext, useEffect, useState } from "react";

import {
    addVehicle as addVehicleApi,
    createOwner as createOwnerApi,
    deleteOwner as deleteOwnerApi,
    deleteVehicle as deleteVehicleApi,
    listOwners,
    updateOwner as updateOwnerApi,
    updateVehicle as updateVehicleApi,
} from "../lib/parking-api";
import { ParkingOwner, ParkingOwnerInput, ParkingVehicleInput } from "../types/Parking";

type ParkingContextValue = {
  owners: ParkingOwner[];
  loading: boolean;
  refreshOwners: () => Promise<void>;
  createOwner: (owner: ParkingOwnerInput, vehicles?: ParkingVehicleInput[]) => Promise<ParkingOwner>;
  updateOwner: (id: string, owner: ParkingOwnerInput) => Promise<ParkingOwner | undefined>;
  deleteOwner: (id: string) => Promise<void>;
  addVehicle: (ownerId: string, vehicle: ParkingVehicleInput) => Promise<ParkingOwner | undefined>;
  updateVehicle: (
    ownerId: string,
    vehicleId: string,
    vehicle: ParkingVehicleInput,
  ) => Promise<ParkingOwner | undefined>;
  deleteVehicle: (ownerId: string, vehicleId: string) => Promise<ParkingOwner | undefined>;
};

const ParkingContext = createContext<ParkingContextValue | undefined>(undefined);

type ParkingProviderProps = {
  children: ReactNode;
};

export function ParkingProvider({ children }: ParkingProviderProps) {
  const [owners, setOwners] = useState<ParkingOwner[]>([]);
  const [loading, setLoading] = useState(true);

  const refreshOwners = async () => {
    const data = await listOwners();
    setOwners(data);
  };

  useEffect(() => {
    let isMounted = true;

    const loadOwners = async () => {
      setLoading(true);

      const data = await listOwners();

      if (isMounted) {
        setOwners(data);
        setLoading(false);
      }
    };

    loadOwners();

    return () => {
      isMounted = false;
    };
  }, []);

  const createOwner = async (owner: ParkingOwnerInput, vehicles: ParkingVehicleInput[] = []) => {
    const createdOwner = await createOwnerApi(owner, vehicles);
    await refreshOwners();
    return createdOwner;
  };

  const updateOwner = async (id: string, owner: ParkingOwnerInput) => {
    const updatedOwner = await updateOwnerApi(id, owner);
    await refreshOwners();
    return updatedOwner;
  };

  const deleteOwner = async (id: string) => {
    await deleteOwnerApi(id);
    await refreshOwners();
  };

  const addVehicle = async (ownerId: string, vehicle: ParkingVehicleInput) => {
    const updatedOwner = await addVehicleApi(ownerId, vehicle);
    await refreshOwners();
    return updatedOwner;
  };

  const updateVehicle = async (ownerId: string, vehicleId: string, vehicle: ParkingVehicleInput) => {
    const updatedOwner = await updateVehicleApi(ownerId, vehicleId, vehicle);
    await refreshOwners();
    return updatedOwner;
  };

  const deleteVehicle = async (ownerId: string, vehicleId: string) => {
    const updatedOwner = await deleteVehicleApi(ownerId, vehicleId);
    await refreshOwners();
    return updatedOwner;
  };

  return (
    <ParkingContext.Provider
      value={{
        owners,
        loading,
        refreshOwners,
        createOwner,
        updateOwner,
        deleteOwner,
        addVehicle,
        updateVehicle,
        deleteVehicle,
      }}
    >
      {children}
    </ParkingContext.Provider>
  );
}

export function useParkingContext() {
  const context = useContext(ParkingContext);

  if (!context) {
    throw new Error("useParkingContext must be used within ParkingProvider");
  }

  return context;
}