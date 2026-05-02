import AppButton from "@/shared/components/AppButton";
import { colors } from "@/styles/colors";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import React from "react";
import { Text, View } from "react-native";

const Error: React.FC = () => {
  return (
    <View className="flex-1 bg-background items-center justify-center gap-7 px-6">
      <Ionicons name="alert-circle" color={colors.danger} size={40} />
      <Text className="text-xl text-center text-danger ">
        Ocorreu um erro ao buscar os detalhes do produto!
      </Text>
      <AppButton onPress={router.back}>Voltar</AppButton>
    </View>
  );
};

export default Error;
