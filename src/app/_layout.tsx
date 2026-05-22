import { Redirect, Stack, useSegments } from "expo-router";

import { AuthProvider, useAuth } from "../contexts/AuthContext";

import { ParkingProvider } from "../contexts/ParkingContext";

function AuthGate({ children }: { children: React.ReactNode }) {
  const segments = useSegments();
  const { isAuthenticated, loading } = useAuth();

  const rootSegment = segments[0];
  const isPublicRoute = rootSegment === "login" || rootSegment === "registro";

  if (loading) {
    return null;
  }

  if (!isAuthenticated && !isPublicRoute) {
    return <Redirect href="/login" />;
  }

  if (isAuthenticated && isPublicRoute) {
    return <Redirect href="/menu" />;
  }

  return children;
}

export default function RootLayout() {
	return (
		<AuthProvider>
			<ParkingProvider>
				<AuthGate>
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
						<Stack.Screen name="registro" options={{ headerShown: false }} />
						<Stack.Screen name="menu" options={{ title: "Estacionamento" }} />
						<Stack.Screen name="cadastro" options={{ title: "Novo Proprietário" }} />
						<Stack.Screen name="lista" options={{ title: "Proprietários" }} />
						<Stack.Screen name="editar/[id]" options={{ title: "Editar Proprietário" }} />
					</Stack>
				</AuthGate>
			</ParkingProvider>
		</AuthProvider>
	);
}