import { useDebounce } from "@/shared/hooks/useDebounde";
import { useProductInfinityQuery } from "@/shared/queries/product/use-product-infinite.query";
import { useFilterStore } from "@/shared/stores/use-filter-store";
import { useState } from "react";

export const useHomeViewModel = () => {
  const { appliedFilter } = useFilterStore();
  const [searchInputText, setSearchInputText] = useState("");
  const currentSearchText = useDebounce(searchInputText);
  const {
    products,
    error,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading,
    isRefetching,
    refetch,
  } = useProductInfinityQuery({
    filters: { ...appliedFilter, searchText: currentSearchText },
  });
  const handleLoadMore = () => {
    if (hasNextPage && !isFetchingNextPage && !isLoading) {
      fetchNextPage();
    }
  };
  const handleEnReached = () => {
    handleLoadMore();
  };

  const handleRefresh = async () => {
    await refetch();
  };
  return {
    handleLoadMore,
    handleRefresh,
    products,
    handleEnReached,
    isLoading,
    hasNextPage,
    isFetchingNextPage,
    isRefetching,
    setSearchInputText,
    searchInputText,
  };
};
