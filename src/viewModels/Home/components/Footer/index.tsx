import { colors } from "@/styles/colors";
import React from "react";
import { ActivityIndicator, View } from "react-native";

interface FooterParams {
  isLoading: boolean;
}
const Footer: React.FC<FooterParams> = ({ isLoading }) => {
  if (!isLoading) {
    return null;
  }

  return (
    <View>
      <ActivityIndicator size={"small"} color={colors["purple-base"]} />
    </View>
  );
};

export default Footer;
