import { colors } from "@/styles/colors";
import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { ActivityIndicator, TouchableOpacity } from "react-native";
import { useFavoriteButton } from "./useFavoriteButton.viewModal";

const FavoriteButtonView: React.FC<ReturnType<typeof useFavoriteButton>> = ({
  loading,
  isFavorite,
  handleChangeFavorite,
}) => {
  if (loading) {
    return <ActivityIndicator size={24} color={colors["purple-base"]} />;
  }

  return (
    <TouchableOpacity onPress={handleChangeFavorite}>
      <Ionicons
        name={isFavorite ? "heart" : "heart-outline"}
        size={24}
        color={isFavorite ? colors.danger : colors["purple-base"]}
      />
    </TouchableOpacity>
  );
};

export default FavoriteButtonView;
