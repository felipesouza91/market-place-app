import { buildImageUrl } from "@/shared/helpers/buildImageUrl";
import { getProductComments } from "@/shared/services/product.service";
import { useInfiniteQuery } from "@tanstack/react-query";

export const useProductCommentsInfiniteQuery = (productId: number) => {
  const query = useInfiniteQuery({
    queryKey: ["product-comments", productId],
    queryFn: ({ pageParam = 1 }) =>
      getProductComments({
        productId,
        pagination: { perPage: 20, page: pageParam },
      }),
    getNextPageParam: (lastPage) => {
      if (lastPage.page < lastPage.totalPages) {
        return lastPage.page + 1;
      }
      return undefined;
    },
    initialPageParam: 1,
  });

  const comments =
    query.data?.pages
      .flatMap((page) => page.data)
      .map((data) => ({
        ...data,
        user: {
          ...data.user,
          avatar: {
            url: data.user.avatar?.url
              ? buildImageUrl(data.user.avatar?.url ?? "")
              : undefined,
          },
        },
      })) ?? [];

  return { comments, ...query };
};
