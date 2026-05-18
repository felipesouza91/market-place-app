import AppPriceText from "@/shared/components/AppPriceText";
import { buildImageUrl } from "@/shared/helpers/buildImageUrl";
import { ProductInterface } from "@/shared/interfaces/product";
import { colors } from "@/styles/colors";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import React from "react";
import { Image, Text, TouchableOpacity, View } from "react-native";
import FavoriteButton from "./components/FavoriteButton";

interface HeaderParams {
  productDetails: ProductInterface;
  onOpenReview: () => void;
}

const Header: React.FC<HeaderParams> = ({ productDetails, onOpenReview }) => {
  return (
    <>
      <View className="pb-5 flex-row justify-between items-center ">
        <TouchableOpacity
          onPress={() => router.push("/home")}
          className="justify-start flex-row items-center gap-3"
        >
          <Ionicons name="arrow-back" size={24} color={colors["purple-base"]} />
          <Text className="text-base text-purple-base ">Voltar</Text>
        </TouchableOpacity>
        <FavoriteButton productId={productDetails.id} />
      </View>
      <View className="w-full rounded-lg  shadow-gray-500/30 bg-white">
        <Image
          source={{ uri: buildImageUrl(productDetails.photo!) }}
          className="w-full rounded-lg h-[192px]"
        />
        <View className="items-center gap-1 absolute top-0 right-0 flex-row bg-blue-light px-2 py-1 rounded-bl-lg rounded-tr-lg">
          <Ionicons name="star" size={16} color={colors["blue-base"]} />
          <Text className="text-sm font-semibold text-gray-800">
            {productDetails.averageRating.toFixed(1)}
          </Text>
          <Text className="text-[10px] font-semibold text-gray-800">/ 5</Text>
        </View>
      </View>
      <View className="bg-background py-8 ">
        <View className="flex-row justify-between items-baseline mb-4">
          <Text className="text-xl font-bold text-gray-800 max-w-[70%]">
            {productDetails.name}
          </Text>
          <View>
            <AppPriceText
              classNameValue="text-xl font-bold text-gray-800 ml-1"
              value={Number(productDetails.value)}
            />
          </View>
        </View>
        <View className="flex-row items-center bg-blue-light p-3 rounded-lg mb-4">
          <View className="bg-blue-base w-9 h-9 items-center justify-center">
            <Ionicons name="trending-up" color={colors.white} size={20} />
          </View>
          <Text className="text-sm text-gray-600 flex-1 ml-5 ">
            <Text className="font-bold">{productDetails.views} pessoas </Text>
            visualizaram este produto nos últimos 7 dias
          </Text>
        </View>
        <View className="mb-4">
          <Text className="text-base leading-6 text-gray-500">
            {productDetails.description}
          </Text>
        </View>
        {(productDetails.width || productDetails.height) && (
          <View className="mb-4">
            {productDetails.width && (
              <Text className="text-base text-gray-500 mb-1">
                <Text className="text-gray-800">Largura: </Text>
                {productDetails.weight}
              </Text>
            )}
            {productDetails.height && (
              <Text className="text-base text-gray-500 mb-1">
                <Text className="text-gray-800">Altura: </Text>
                {productDetails.height}
              </Text>
            )}
          </View>
        )}
        <View className="mb-6 ">
          <Text className="text-base font-bold text-gray-800">Categoria</Text>
          <Text className="text-base text-gray-600">
            {productDetails.category.name}
          </Text>
        </View>
        <View className="flex-row justify-between items-center pt-4 border-t border-gray-200">
          <Text className="text-lg font-bold text-gray-800">Avaliações</Text>
          <TouchableOpacity onPress={onOpenReview}>
            <Text className="text-purple-base text-base font-medium">
              Avaliar
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </>
  );
};

export default Header;
