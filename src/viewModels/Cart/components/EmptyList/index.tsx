import AppButton from "@/shared/components/AppButton";
import { colors } from "@/styles/colors";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import React from "react";
import { Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const EmptyList: React.FC = () => {
  return (
    <SafeAreaView className="flex-1 ">
      <View className="flex-1 items-center px-[20px] pt-16">
        <Ionicons name="cart-outline" size={80} color={colors.gray[200]} />
        <Text className="text-xl font-bold text-gray-700 mt-4 mb-4">
          Seu carrinho esta vazio
        </Text>
        <Text className="text-base text-center text-gray-400 mb-8">
          Explore o catalogo de produtos e faça sua primeira compra
        </Text>
      </View>
      <AppButton
        onPress={() => router.push("/(private)/(tabs)/home")}
        leftIcon="storefront-outline"
        variant="outlined"
        className="w-[197px] self-center"
      >
        Explorar produtos
      </AppButton>
    </SafeAreaView>
  );
};

export default EmptyList;
