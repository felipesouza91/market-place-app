import AppButton from "@/shared/components/AppButton";
import AppPriceText from "@/shared/components/AppPriceText";
import { useCartStore } from "@/shared/stores/cart-store";
import { colors } from "@/styles/colors";
import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { Text, TouchableOpacity, View } from "react-native";

interface CardFooterParams {
  openCardBottomSheet: () => void;
}

const CartFooter: React.FC<CardFooterParams> = ({ openCardBottomSheet }) => {
  const { total } = useCartStore();

  return (
    <View className="bg-white p-4 rounded-lg mt-6">
      <View className="flex-row justify-between items-center mb-4">
        <Text className="text-sm font-semibold text-gray-600">VALOR TOTAL</Text>
        <AppPriceText
          value={total}
          classNameCurrency="text-base  text-gray-900 font-bold"
          classNameValue="text-base text-gray-900 font-bold"
        />
      </View>
      <View className="mb-4">
        <View className="flex-row justify-between items-center mb-3">
          <Text className="text-[10px] font-semibold text-gray-600">
            CARTÕES DE CREDITO
          </Text>
          <TouchableOpacity
            className="flex-row items-center gap-1"
            onPress={openCardBottomSheet}
          >
            <Ionicons
              name="card-outline"
              size={20}
              color={colors["purple-base"]}
            />
            <Text className="text-purple-base ml-2 text-sm font-bold">
              Adicionar cartão
            </Text>
          </TouchableOpacity>
        </View>
        <AppButton className="mt-4 ">Confirmar compra</AppButton>
      </View>
    </View>
  );
};

export default CartFooter;
