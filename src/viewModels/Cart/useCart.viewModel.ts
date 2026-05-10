import { useGetCreditCardsQuery } from "@/shared/queries/credit-cards/use-get-credit-card.query";
import { useBottomSheetStore } from "@/shared/stores/bottomsheet-store";
import { useCartStore } from "@/shared/stores/cart-store";
import { createElement } from "react";
import AddCardBottomSheet from "./components/AddCardBottomSheet";

export const useCartViewModel = () => {
  const { products } = useCartStore();
  const { open: openBottomSheet } = useBottomSheetStore();

  const { data: creditCards = [], isLoading: loadingCreditCard } =
    useGetCreditCardsQuery();

  const handleOpenCardBottomSheet = () => {
    openBottomSheet({
      content: createElement(AddCardBottomSheet),
    });
  };

  return {
    products,
    handleOpenCardBottomSheet,
    creditCards,
    loadingCreditCard,
  };
};
