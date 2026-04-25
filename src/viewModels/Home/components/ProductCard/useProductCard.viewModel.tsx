import { ProductInterface } from "@/shared/interfaces/product";

export interface UseProductCardViewModelParams {
  product: ProductInterface;
}

export const useProductCardViewModel = ({
  product,
}: UseProductCardViewModelParams) => {
  const formartProductName = (name: string) => {
    if (name.length >= 17) {
      return `${name.slice(0, 17)}...`;
    } else {
      return name;
    }
  };

  const formartRating = product.averageRating.toFixed(1).replace(",", ".");

  const displayName = formartProductName(product.name);

  return { product, displayName, formartRating };
};
