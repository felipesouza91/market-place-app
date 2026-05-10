import { CreditCardInterface } from "@/shared/interfaces/credit-card";
import { colors } from "@/styles/colors";
import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { Text, TouchableOpacity, View } from "react-native";
import { useCreditCardItem } from "./useCreditCartItem.viewModel";

interface CreditCardItemViewParams extends ReturnType<
  typeof useCreditCardItem
> {
  isSelected: boolean;
  setSelectedCreditCard: (value: CreditCardInterface) => void;
}

const CreditCardItemView: React.FC<CreditCardItemViewParams> = ({
  isSelected,
  creditCard,
  formatedExpirationDate,
  formatedCardNumber,
  setSelectedCreditCard,
}) => {
  return (
    <TouchableOpacity
      className={`p-4 rounded-lg border-[1px] bg-white ${isSelected ? "border-purple-base" : "border-gray-100"}`}
      onPress={() => setSelectedCreditCard(creditCard)}
    >
      <View className="flex-row  justify-between">
        <View className="mr-4">
          <Ionicons
            name="card-outline"
            size={24}
            color={colors["purple-base"]}
          />
        </View>
        <View className="flex-1">
          <Text className="text-base">Cartão final {formatedCardNumber}</Text>
          <Text className="text-sm text-gray-500">
            {formatedExpirationDate}
          </Text>
        </View>
        <TouchableOpacity>
          <Ionicons name="pencil" color={colors["purple-base"]} size={18} />
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
};

export default CreditCardItemView;
