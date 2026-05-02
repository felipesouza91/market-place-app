import AppButton from "@/shared/components/AppButton";
import { colors } from "@/styles/colors";
import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { Text, View } from "react-native";

interface AddToCardSuccessModalParams {
  productName: string;
  onGoToCart: () => void;
  onClose: () => void;
  onContinueShopping: () => void;
}

const AddToCardSuccessModal: React.FC<AddToCardSuccessModalParams> = ({
  onClose,
  onContinueShopping,
  onGoToCart,
  productName,
}) => {
  return (
    <View className="bg-white rounded-xl p-6 w-full mx-w-sm">
      <View className="items-center mb-4">
        <View className="w-16 h-16 bg-green-100 items-center justify-center rounded-full mb-3">
          <Ionicons name="checkmark" size={32} color={colors.success} />
        </View>
        <Text className="text-xl font-bold text-gray-900 text-center">
          Producto adicionado!
        </Text>
      </View>
      <Text className="text-gray-600 text-center mb-6">
        <Text className="font-semibold">{productName}</Text> foi adicionado ao
        seu carrinho com sucesso
      </Text>
      <View className="gap-3">
        <AppButton leftIcon="cart" onPress={onGoToCart}>
          Ver carrinho
        </AppButton>
        <AppButton variant="outlined" onPress={onContinueShopping}>
          Continuar comprando
        </AppButton>
      </View>
    </View>
  );
};

export default AddToCardSuccessModal;
