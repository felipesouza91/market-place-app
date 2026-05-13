import AppButton from "@/shared/components/AppButton";
import AppInputController from "@/shared/components/AppInputController";
import { colors } from "@/styles/colors";
import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import CreditCard from "./components/CreditCard";
import { useAddCardBottomSheet } from "./useAddCardBottomSheet.viewModel";

const AddCardBottomSheetView: React.FC<
  ReturnType<typeof useAddCardBottomSheet>
> = ({
  control,
  cardData,
  formErrors,
  isFlipped,
  focusedField,
  expirationDateMask,
  cardNumberMask,
  handleCreateCreditCart,
  handleFieldBlur,
  handleFieldFocus,
  closeBottomSheet,
}) => {
  return (
    <ScrollView className="flex-1">
      <View className="p-8">
        <View className="flex-row items-center justify-between mb-6">
          <Text className="font-bold text-2xl text-center text-gray-900">
            Adicionar cartão
          </Text>
          <TouchableOpacity
            onPress={closeBottomSheet}
            className="w-8 items-center justify-center border border-b-gray-400 rounded-[10px]"
          >
            <Ionicons name="close" size={24} color={colors.gray[400]} />
          </TouchableOpacity>
        </View>
        <CreditCard
          isFlipped={isFlipped}
          focusedField={focusedField}
          creditCard={cardData}
        />
        <View className="mt-6 gap-4">
          <AppInputController
            control={control}
            name="titularName"
            leftIcon="person-outline"
            label="NOME DO TITULAR"
            placeholder="Nome completo"
            errors={formErrors.titularName}
            onFocus={() => handleFieldFocus("name")}
            onBlur={handleFieldBlur}
          />
          <AppInputController
            control={control}
            name="number"
            leftIcon="card-outline"
            label="NÚMERO"
            placeholder="Número do cartão"
            mask={cardNumberMask}
            maxLength={19}
            errors={formErrors.number}
            onFocus={() => handleFieldFocus("number")}
            onBlur={handleFieldBlur}
          />
          <View className="flex-row gap-2">
            <View className="flex-1">
              <AppInputController
                control={control}
                name="expirationDate"
                leftIcon="calendar-outline"
                label="VENCIMENTO"
                placeholder="MM/AA"
                keyboardType="numeric"
                maxLength={5}
                mask={expirationDateMask}
                errors={formErrors.expirationDate}
                onFocus={() => handleFieldFocus("expiry")}
                onBlur={handleFieldBlur}
              />
            </View>
            <View className="flex-1">
              <AppInputController
                control={control}
                name="cvv"
                leftIcon="lock-closed-outline"
                label="CVV"
                placeholder="000"
                keyboardType="numeric"
                maxLength={3}
                errors={formErrors.cvv}
                onFocus={() => handleFieldFocus("cvv")}
                onBlur={handleFieldBlur}
              />
            </View>
          </View>
        </View>
        <View className="flex-row gap-4 pb-5 mt-8">
          <View className="flex-1">
            <AppButton variant="outlined">Cancelar</AppButton>
          </View>
          <View className="flex-1">
            <AppButton onPress={handleCreateCreditCart}>Salvar</AppButton>
          </View>
        </View>
      </View>
    </ScrollView>
  );
};

export default AddCardBottomSheetView;
