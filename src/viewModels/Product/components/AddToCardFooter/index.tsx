import AppButton from "@/shared/components/AppButton";
import AppPriceText from "@/shared/components/AppPriceText";
import { ProductInterface } from "@/shared/interfaces/product";
import React from "react";
import { View } from "react-native";

interface AddToCardFooterParams {
  product: ProductInterface;
  handleAddToCart: () => void;
}

const AddToCardFooter: React.FC<AddToCardFooterParams> = ({
  product,
  handleAddToCart,
}) => {
  return (
    <View className="fixed bg-white bottom-0 right-0 left-0 p-7 h-[126px] flex-row gap-7 items-center justify-between">
      <AppPriceText value={Number(product.value)} />

      <AppButton
        leftIcon="card"
        className="w-[125px] h-[40px]"
        onPress={handleAddToCart}
      >
        Adicionar
      </AppButton>
    </View>
  );
};

export default AddToCardFooter;
