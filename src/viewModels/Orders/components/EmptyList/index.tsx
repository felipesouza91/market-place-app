import AppButton from "@/shared/components/AppButton";
import { colors } from "@/styles/colors";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import React from "react";
import { Text, View } from "react-native";

const EmptyList: React.FC = () => {
  return (
    <View className="flex-1 items-center px-20 pt-16">
      <Ionicons name="clipboard-outline" size={80} color={colors.gray[200]} />
      <Text className="text-xl font-bold text-gray-700 my-4 text-center">
        Voçe ainda não tem pedidos
      </Text>
      <Text className="text-base text-gray-400 my-4 mb-8 text-center">
        Explore o catalogo de produtos e faça sua primeira compra
      </Text>
      <AppButton
        variant="outlined"
        onPress={() => router.push("/home")}
        leftIcon="storefront-outline"
      >
        Explorar produtos
      </AppButton>
    </View>
  );
};

export default EmptyList;
