import { AppBottomSheet } from "@/shared/components/AppBottomSheet";
import { useUserStore } from "@/shared/stores/use-store";
import { Redirect, Stack } from "expo-router";
import React from "react";

const PrivateLayout: React.FC = () => {
  const { token, user } = useUserStore();

  if (!user || !token) {
    return <Redirect href="/(public)/login" />;
  }

  return (
    <>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="product/[id]" />
      </Stack>
      <AppBottomSheet />
    </>
  );
};

export default PrivateLayout;
