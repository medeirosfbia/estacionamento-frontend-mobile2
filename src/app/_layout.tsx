import { Stack } from "expo-router";

import { ParkingProvider } from "../contexts/ParkingContext";

export default function RootLayout() {
	return (
		<ParkingProvider>
			<Stack
				screenOptions={{
					headerStyle: { backgroundColor: "#0F172A" },
					headerTintColor: "#FFFFFF",
					headerTitleStyle: { fontWeight: "700" },
					contentStyle: { backgroundColor: "#F8FAFC" },
				}}
			>
				<Stack.Screen name="index" options={{ headerShown: false }} />
				<Stack.Screen name="login" options={{ headerShown: false }} />
				<Stack.Screen name="menu" options={{ title: "Estacionamento" }} />
				<Stack.Screen name="cadastro" options={{ title: "Novo Proprietário" }} />
				<Stack.Screen name="lista" options={{ title: "Proprietários" }} />
				<Stack.Screen name="editar/[id]" options={{ title: "Editar Proprietário" }} />
			</Stack>
		</ParkingProvider>
	);
}