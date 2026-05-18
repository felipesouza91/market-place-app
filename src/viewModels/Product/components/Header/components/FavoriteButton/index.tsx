import React from "react";
import FavoriteButtonView from "./FavoriteButtn.view";
import { useFavoriteButton } from "./useFavoriteButton.viewModal";

interface FavoriteButtonParams {
  productId: number;
}

const FavoriteButton: React.FC<FavoriteButtonParams> = ({ productId }) => {
  const props = useFavoriteButton(productId);
  return <FavoriteButtonView {...props} />;
};

export default FavoriteButton;
