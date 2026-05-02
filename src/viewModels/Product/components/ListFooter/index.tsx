import { colors } from "@/styles/colors";
import React from "react";
import { ActivityIndicator, View } from "react-native";

interface ListFooterParams {
  isLoadingMore: boolean;
}

const ListFooter: React.FC<ListFooterParams> = ({ isLoadingMore }) => {
  if (!isLoadingMore) {
    return null;
  }

  return (
    <View className="py-4">
      <ActivityIndicator color={colors["purple-base"]} size="small" />
    </View>
  );
};

export default ListFooter;
