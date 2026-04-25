import { useUserStore } from "@/shared/stores/use-store";
import { Redirect } from "expo-router";
import React from "react";

const App: React.FC = () => {
  const { user, token } = useUserStore();
  if (user && token) {
    return <Redirect href="/home" />;
  }
  return <Redirect href="/(public)/login" />;
};

export default App;
