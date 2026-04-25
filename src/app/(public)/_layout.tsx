import { useUserStore } from "@/shared/stores/use-store";
import { Redirect, Stack } from "expo-router";
import React from "react";

const PublicLayout: React.FC = () => {
  const { token, user } = useUserStore();

  if (user && token) {
    return <Redirect href="/(private)/home" />;
  }

  return <Stack screenOptions={{ headerShown: false }} />;
};

export default PublicLayout;
