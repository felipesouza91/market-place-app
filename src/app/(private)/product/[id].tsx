import ProductView from "@/viewModels/Product/Product.view";
import { useProductViewMode } from "@/viewModels/Product/useProduct.viewModel";
import { useLocalSearchParams } from "expo-router";
import React from "react";

const Product: React.FC = () => {
  const { id } = useLocalSearchParams<{ id: string }>();
  const viewModelProps = useProductViewMode(Number(id));
  return <ProductView {...viewModelProps} />;
};

export default Product;
