import ProductView from "@/viewModels/Product/Product.view";
import { useProductViewMode } from "@/viewModels/Product/useProduct.viewModel";
import { useLocalSearchParams } from "expo-router";
import React from "react";

const Product: React.FC = () => {
  const { id, openFeedbackBottomsheet } = useLocalSearchParams<{
    id: string;
    openFeedbackBottomsheet?: string;
  }>();
  const viewModelProps = useProductViewMode({
    productId: Number(id),
    openFeedbackBottomsheet: Boolean(openFeedbackBottomsheet),
  });
  return <ProductView {...viewModelProps} />;
};

export default Product;
