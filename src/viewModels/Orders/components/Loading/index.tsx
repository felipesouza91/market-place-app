import { colors } from "@/styles/colors";
import React from "react";
import { ActivityIndicator, Text, View } from "react-native";

const Loading: React.FC = () => {
  return (
    <View className="flex-1 items-center justify-center">
      <ActivityIndicator size="large" color={colors["purple-base"]} />
      <Text className="text-gray-600 mt-4">Carregando pedidos...</Text>
    </View>
  );
};

export default Loading;
