import { getProductCategories } from "@/shared/services/product.service";
import { useQuery } from "@tanstack/react-query";

export const useProductCategoriesQuery = () => {
  const query = useQuery({
    queryKey: ["products-categories"],
    staleTime: 1000 * 60 * 60,
    queryFn: getProductCategories,
  });
  return query;
};
