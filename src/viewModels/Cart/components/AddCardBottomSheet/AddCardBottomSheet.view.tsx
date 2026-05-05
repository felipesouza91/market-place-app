import AppButton from "@/shared/components/AppButton";
import AppInput from "@/shared/components/AppInput";
import { colors } from "@/styles/colors";
import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import { useAddCardBottomSheet } from "./useAddCardBottomSheet.viewModel";

const AddCardBottomSheetView: React.FC<
  ReturnType<typeof useAddCardBottomSheet>
> = ({}) => {
  return (
    <ScrollView className="flex-1">
      <View className="p-8">
        <View className="flex-row items-center justify-between mb-6">
          <Text className="font-bold text-2xl text-center text-gray-900">
            Adicionar cartão
          </Text>
          <TouchableOpacity className="w-8 items-center justify-center border border-b-gray-400 rounded-[10px]">
            <Ionicons name="close" size={24} color={colors.gray[400]} />
          </TouchableOpacity>
        </View>
        <View className="mt-6 gap-4">
          <AppInput
            leftIcon="person-outline"
            label="NOME DO TITULAR"
            placeholder="Nome completo"
          />
          <View className="flex-row gap-2">
            <View className="flex-1">
              <AppInput
                leftIcon="calendar-outline"
                label="VENCIMENTO"
                placeholder="MM/AA"
                keyboardType="numeric"
                maxLength={5}
              />
            </View>
            <View className="flex-1">
              <AppInput
                leftIcon="lock-closed-outline"
                label="CVV"
                placeholder="000"
                keyboardType="numeric"
                maxLength={3}
              />
            </View>
          </View>
        </View>
        <View className="flex-row gap-4 pb-5 mt-8">
          <View className="flex-1">
            <AppButton variant="outlined">Cancelar</AppButton>
          </View>
          <View className="flex-1">
            <AppButton>Salvar</AppButton>
          </View>
        </View>
      </View>
    </ScrollView>
  );
};

export default AddCardBottomSheetView;
