import AppInput from "@/shared/components/AppInput";
import { useBottomSheetStore } from "@/shared/stores/bottomsheet-store";
import { colors } from "@/styles/colors";
import Filter from "@/viewModels/Home/components/Filter";
import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { Text, TouchableOpacity, View } from "react-native";

interface SearchInputParams {
  setSearchInputText: (text: string) => void;
  inputValue: string;
}

const SearchInput: React.FC<SearchInputParams> = ({
  setSearchInputText,
  inputValue,
}) => {
  const { open } = useBottomSheetStore();
  return (
    <View className="mb-3 mt-6">
      <Text className="text-2xl font-bold mt-6 ">Explore Produtos</Text>
      <View className="flex-row">
        <View className="flex-1">
          <AppInput
            leftIcon="search"
            className="text-lg flex-1"
            placeholder="Pesquisar"
            onChangeText={setSearchInputText}
            value={inputValue}
          />
        </View>
        <TouchableOpacity
          onPress={() => {
            open({ content: <Filter /> });
          }}
          className="ml-5 mt-6 items-center justify-center rounded-xl border-[1px] h-[48px] w-[48px] border-purple-base"
        >
          <Ionicons
            name="filter-outline"
            size={24}
            color={colors["purple-base"]}
          />
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default SearchInput;
