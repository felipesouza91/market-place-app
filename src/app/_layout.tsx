import AppModal from "@/shared/components/AppModal";
import { useNotifications } from "@/shared/hooks/useNotifications";
import { useOneSignal } from "@/shared/hooks/useOneSignal";
import "@/styles/global.css";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Stack } from "expo-router";
import React from "react";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { KeyboardProvider } from "react-native-keyboard-controller";
import ToastManager from "toastify-react-native";
const queryClient = new QueryClient();

const RootLayout: React.FC = () => {
  useNotifications();
  useOneSignal();
  return (
    <GestureHandlerRootView className="flex-1">
      <QueryClientProvider client={queryClient}>
        <KeyboardProvider>
          <Stack screenOptions={{ headerShown: false }}>
            <Stack.Screen name="(public)" />
            <Stack.Screen name="(private)" />
          </Stack>
          <AppModal />

          <ToastManager useModal={false} />
        </KeyboardProvider>
      </QueryClientProvider>
    </GestureHandlerRootView>
  );
};

export default RootLayout;
