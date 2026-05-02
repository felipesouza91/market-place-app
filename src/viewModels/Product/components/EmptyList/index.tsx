import { colors } from "@/styles/colors";
import React from "react";
import { ActivityIndicator, Text, View } from "react-native";

interface EmptyListParams {
  isLoadingComments: boolean;
}

const EmptyList: React.FC<EmptyListParams> = ({ isLoadingComments }) => {
  if (isLoadingComments) {
    return (
      <View className="items-center py-8 gap-2">
        <ActivityIndicator color={colors["purple-base"]} size="small" />
        <Text className="text-gray-500">Carregando avaliações</Text>
      </View>
    );
  }
  return (
    <View className="py-8 items-center">
      <Text className="text-gray-500 text-base">
        Ainda não ha avaliações para este produto
      </Text>
      <Text className="text-gray-400 mt-1 text-sm">
        Seja o primeiro a avaliar
      </Text>
    </View>
  );
};

export default EmptyList;
