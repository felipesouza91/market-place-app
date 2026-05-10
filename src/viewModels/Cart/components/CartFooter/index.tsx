import { CreditCardInterface } from "@/shared/interfaces/credit-card";
import React from "react";
import CartFooterView from "./CartFooter.view";
import { useCartFooter } from "./useCartFooter.viewModel";

export interface CardFooterParams {
  openCardBottomSheet: () => void;
  creditCards: CreditCardInterface[];
  loadingCreditCard: boolean;
}

const CartFooter: React.FC<CardFooterParams> = ({
  openCardBottomSheet,
  creditCards,
  loadingCreditCard,
}) => {
  const props = useCartFooter();
  return (
    <CartFooterView
      {...props}
      creditCards={creditCards}
      loadingCreditCard={loadingCreditCard}
      openCardBottomSheet={openCardBottomSheet}
    />
  );
};

export default CartFooter;
