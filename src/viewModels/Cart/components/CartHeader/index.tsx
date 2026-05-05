import React from "react";
import { Text, View } from "react-native";

const CartHeader: React.FC = () => {
  return (
    <View className="py-3 gap-1 mb-4">
      <Text className="text-[20px] font-bold text-gray-800">Carrinho</Text>
      <Text className="text-gray-400">Veja seu carrinho de compras</Text>
    </View>
  );
};

export default CartHeader;
