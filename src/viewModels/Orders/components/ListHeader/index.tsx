import React from "react";
import { Text, View } from "react-native";

const ListHeader: React.FC = () => {
  return (
    <View className="py-3 gap-1 mb-4">
      <Text className="text-[20px] font-bold text-gray-900">Pedidos</Text>
      <Text className="text-gray-400">
        Confira sua lista de produtos comprados
      </Text>
    </View>
  );
};

export default ListHeader;
