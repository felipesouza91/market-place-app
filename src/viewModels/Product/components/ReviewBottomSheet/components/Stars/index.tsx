import { colors } from "@/styles/colors";
import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { TouchableOpacity } from "react-native";

interface StarsParams {
  rating: number;
  handleRatingChange: (rating: number) => void;
}

const Stars: React.FC<StarsParams> = ({ rating, handleRatingChange }) => {
  return Array.from({ length: 5 }, (_, index) => {
    const starNumber = index + 1;
    const isSelected = starNumber <= rating;
    return (
      <TouchableOpacity
        key={starNumber}
        onPress={() => handleRatingChange(starNumber)}
      >
        <Ionicons
          size={32}
          name={isSelected ? "star" : "star-outline"}
          color={isSelected ? colors["purple-base"] : colors.gray[200]}
        />
      </TouchableOpacity>
    );
  });
};

export default Stars;
