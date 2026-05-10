import AppButton from "@/shared/components/AppButton";
import AppPriceText from "@/shared/components/AppPriceText";
import { colors } from "@/styles/colors";
import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { ActivityIndicator, Text, TouchableOpacity, View } from "react-native";
import { FlatList } from "react-native-gesture-handler";
import { CardFooterParams } from ".";
import CreditCardItem from "../CreditCardItem";
import { useCartFooter } from "./useCartFooter.viewModel";

interface CardFooterParamsViewParams
  extends ReturnType<typeof useCartFooter>, CardFooterParams {}

const CartFooterView: React.FC<CardFooterParamsViewParams> = ({
  total,
  creditCards,
  isOrderLoading,
  loadingCreditCard,
  selectedCreditCard,
  submitOrder,
  openCardBottomSheet,
  setSelectedCreditCard,
}) => {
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

        {loadingCreditCard ? (
          <View className="py-4 items-center">
            <ActivityIndicator size="small" color={colors["purple-base"]} />
            <Text className="text-gray-500 text-sm mt-2">
              Carregando cartoes
            </Text>
          </View>
        ) : (
          <FlatList
            data={creditCards}
            contentContainerClassName="gap-2"
            keyExtractor={(item) => item.number}
            renderItem={({ item }) => (
              <CreditCardItem
                creditCard={item}
                isSelected={item.id === selectedCreditCard?.id}
                setSelectedCreditCard={setSelectedCreditCard}
              />
            )}
          />
        )}

        <AppButton
          className="mt-4"
          onPress={submitOrder}
          isLoading={isOrderLoading}
        >
          Confirmar compra
        </AppButton>
      </View>
    </View>
  );
};

export default CartFooterView;
