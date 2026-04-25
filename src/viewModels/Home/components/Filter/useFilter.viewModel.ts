import { useProductCategoriesQuery } from "@/shared/queries/product/use-product-categories.query";
import { useBottomSheetStore } from "@/shared/stores/bottomsheet-store";
import { useFilterStore } from "@/shared/stores/use-filter-store";

export const useFilterViewModel = () => {
  const { data: productsCategories, isLoading } = useProductCategoriesQuery();
  const { close } = useBottomSheetStore();

  const { updateFilter, filterState, applyFilters, resetFilter } =
    useFilterStore();
  const handleValueMaxChange = (value: number) =>
    updateFilter({ key: "valueMax", value });

  const handleValueMinChange = (value: number) =>
    updateFilter({ key: "valueMin", value });

  const handleCategoryToggle = (categoryId: number) => {
    const categoryAlreadInArray =
      filterState.selectedCategories.includes(categoryId);
    if (categoryAlreadInArray) {
      updateFilter({
        key: "selectedCategories",
        value: filterState.selectedCategories.filter(
          (data) => data !== categoryId,
        ),
      });
    } else {
      updateFilter({
        key: "selectedCategories",
        value: [...filterState.selectedCategories, categoryId],
      });
    }
  };

  const handleApplyFilters = () => {
    applyFilters();
    close();
  };

  const handleResetFilter = () => {
    resetFilter();
    close();
  };

  return {
    productsCategories,
    isLoading,
    selectedCategories: filterState.selectedCategories,
    handleCategoryToggle,
    handleValueMinChange,
    handleValueMaxChange,
    handleApplyFilters,
    handleResetFilter,
  };
};
