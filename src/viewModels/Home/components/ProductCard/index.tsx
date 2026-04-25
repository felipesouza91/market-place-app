import { ProductInterface } from "@/shared/interfaces/product";
import React from "react";
import ProductCardView from "./ProductCard.view";
import { useProductCardViewModel } from "./useProductCard.viewModel";

interface ProductCardProps {
  product: ProductInterface;
}

const ProductCard: React.FC<ProductCardProps> = (props) => {
  const viewModel = useProductCardViewModel(props);

  return <ProductCardView {...viewModel} />;
};

export default ProductCard;
