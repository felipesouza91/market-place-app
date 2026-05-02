import { getProductById } from "@/shared/services/product.service";
import { useQuery } from "@tanstack/react-query";

export const useProductDetailQuery = (productId: number) => {
  const query = useQuery({
    queryFn: async () => getProductById(productId),
    queryKey: ["product-detail", productId],
  });

  return query;
};
