import { getUserComment } from "@/shared/services/product.service";
import { useQuery } from "@tanstack/react-query";

export const useGetUserCommentsQuery = (productId: number) => {
  const query = useQuery({
    queryKey: ["user-comment", productId],
    queryFn: () => getUserComment(productId),
    staleTime: 1000 * 60 * 5,
  });
  return query;
};
