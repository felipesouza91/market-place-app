import { colors } from "@/styles/colors";
import { Ionicons } from "@expo/vector-icons";
import { Checkbox } from "expo-checkbox";
import React from "react";
import { Text, TouchableOpacity, View } from "react-native";

import AppButton from "@/shared/components/AppButton";
import AppInput from "@/shared/components/AppInput";
import { useFilterViewModel } from "./useFilter.viewModel";

const FilterView: React.FC<ReturnType<typeof useFilterViewModel>> = ({
  isLoading,
  productsCategories,
  selectedCategories,
  handleCategoryToggle,
  handleValueMaxChange,
  handleValueMinChange,
  handleApplyFilters,
  handleResetFilter,
}) => {
  return (
    <View>
      <View className="flex-row items-center justify-between p-4 px-6">
        <Text className="text-lg font-bold text-gray-900">
          Filtrar anuncions
        </Text>
        <TouchableOpacity>
          <Ionicons name="close" size={20} color={colors["blue-base"]} />
        </TouchableOpacity>
      </View>
      <View className="p-4 px-6">
        <Text className="font-semibold text-base text-gray-300">VALOR</Text>
        <View className="flex-row mb-4 w-full">
          <View className="flex-1">
            <AppInput
              placeholder="De"
              keyboardType="numeric"
              containerClassName="w-[90%]"
              onChangeText={(value) => handleValueMinChange(Number(value))}
            />
          </View>
          <View className="flex-1">
            <AppInput
              placeholder="Até"
              keyboardType="numeric"
              containerClassName="w-[90%]"
              onChangeText={(value) => handleValueMaxChange(Number(value))}
            />
          </View>
        </View>
        <Text className="font-semibold text-base text-gray-300 mb-2">
          CATEGORIA
        </Text>

        {isLoading ? (
          <Text>Carregando categorias</Text>
        ) : (
          <View className="mb-6 gap-3">
            {productsCategories?.map((data) => (
              <TouchableOpacity
                key={data.id}
                className="flex-row items-center gap-2"
                onPress={() => handleCategoryToggle(data.id)}
              >
                <Checkbox
                  value={selectedCategories.includes(data.id)}
                  onValueChange={() => handleCategoryToggle(data.id)}
                  color={colors["purple-base"]}
                  className="rounded-full"
                />
                <Text className="text-base text-gray-400">{data.name}</Text>
              </TouchableOpacity>
            ))}
          </View>
        )}

        <View className="flex-row gap-3 mt-4 mb-6">
          <View className="flex-1">
            <AppButton variant="outlined" onPress={handleResetFilter}>
              Limpar filtro
            </AppButton>
          </View>
          <View className="flex-1">
            <AppButton onPress={handleApplyFilters}>Filtrar</AppButton>
          </View>
        </View>
      </View>
    </View>
  );
};

export default FilterView;
