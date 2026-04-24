import { Stack } from "expo-router";
import { AppProviders } from "@app-shell/providers";

export default function RootLayout() {
  return (
    <AppProviders>
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="auth" options={{ title: "Iniciar sesion" }} />
        <Stack.Screen name="proyecto/[id]" options={{ title: "Detalle del Proyecto" }} />
        <Stack.Screen name="proyecto/editar/[id]" options={{ title: "Editar Proyecto" }} />
        <Stack.Screen name="+not-found" />
      </Stack>
    </AppProviders>
  );
}
