import { CartProduct } from "@/shared/stores/cart-store";
import React from "react";
import ProductCartCardView from "./ProductCartCar.view";
import { useProductCartCard } from "./useProductCartCard.viewModel";

interface ProductCartCardParams {
  product: CartProduct;
}

const ProductCartCard: React.FC<ProductCartCardParams> = ({ product }) => {
  const props = useProductCartCard();
  return <ProductCartCardView {...props} product={product} />;
};

export default ProductCartCard;
