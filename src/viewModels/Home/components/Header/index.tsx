import { buildImageUrl } from "@/shared/helpers/buildImageUrl";
import { useUserStore } from "@/shared/stores/use-store";
import { colors } from "@/styles/colors";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import React from "react";
import { Image, Text, TouchableOpacity, View } from "react-native";

const HomeHeader: React.FC = () => {
  const { user } = useUserStore();
  return (
    <View>
      <TouchableOpacity
        className="flex-row items-center gap-6"
        onPress={() => router.push("/profile")}
      >
        <View className="relative">
          {user?.avatarUrl ? (
            <Image
              source={{ uri: buildImageUrl(user.avatarUrl) }}
              className="w-[56px] h-[56px] rounded-[12px] border-shape"
            />
          ) : (
            <View className="w-[56px] h-[56px] rounded-[12px] items-center justify-center bg-shape border-2 border-gray-200">
              <Ionicons name="person" size={24} color={colors.gray[300]} />
            </View>
          )}
        </View>
        <View>
          <Text className="font-bold text-base">
            Ola {user?.name.split(" ")[0] || "Usuàrio"}
          </Text>
          <View className="flex-row items-center gap-2 ">
            <Text className="text-purple-base font-bold text-sm">
              Ver perfil
            </Text>
            <Ionicons
              name="arrow-forward-outline"
              color={colors["purple-base"]}
              size={20}
            />
          </View>
        </View>
      </TouchableOpacity>
    </View>
  );
};

export default HomeHeader;
