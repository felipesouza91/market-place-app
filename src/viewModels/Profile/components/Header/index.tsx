import { colors } from "@/styles/colors";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import React from "react";
import { Text, TouchableOpacity, View } from "react-native";

interface HeaderParams {
  handleLogout: () => void;
}

const Header: React.FC<HeaderParams> = ({ handleLogout }) => {
  return (
    <View className="flex-row items-center justify-between py-3 border-shape">
      <TouchableOpacity
        onPress={() => router.back()}
        className="flex-row items-center gap-1"
      >
        <Ionicons name="arrow-back" color={colors["purple-base"]} size={24} />
        <Text className="text-purple-base text-base">Voltar</Text>
      </TouchableOpacity>
      <TouchableOpacity
        onPress={handleLogout}
        className="flex-row items-center gap-1"
      >
        <Ionicons name="log-out-outline" color={colors.danger} size={20} />
        <Text className="text-danger text-base">Sair</Text>
      </TouchableOpacity>
    </View>
  );
};

export default Header;
