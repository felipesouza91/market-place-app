import React from "react";
import { Image, Text, View } from "react-native";

type AuthFormHeaderProps = {
  title: string;
  subtitle: string;
};

const AuthFormHeader: React.FC<AuthFormHeaderProps> = ({ title, subtitle }) => {
  return (
    <View className="items-center mb-8">
      <Image
        resizeMode="contain"
        className="w-[80px] h-[80px] mb-8"
        source={require("../../../assets/imagens/Logo.png")}
      />
      <Text className="text-3xl font-bold mb-3 text-gray-500">{title}</Text>
      <Text className="text-base text-gray-300 text-center">{subtitle}</Text>
    </View>
  );
};

export default AuthFormHeader;
