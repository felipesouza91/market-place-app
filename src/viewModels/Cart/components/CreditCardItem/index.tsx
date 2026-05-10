import { CreditCardInterface } from "@/shared/interfaces/credit-card";
import React from "react";
import CreditCardItemView from "./CreditCartItem.view";
import { useCreditCardItem } from "./useCreditCartItem.viewModel";

interface CreditCardItemParams {
  creditCard: CreditCardInterface;
  isSelected: boolean;
  setSelectedCreditCard: (value: CreditCardInterface) => void;
}

const CreditCardItem: React.FC<CreditCardItemParams> = ({
  creditCard,
  isSelected,
  setSelectedCreditCard,
}) => {
  const props = useCreditCardItem(creditCard);
  return (
    <CreditCardItemView
      {...props}
      isSelected={isSelected}
      setSelectedCreditCard={setSelectedCreditCard}
    />
  );
};

export default CreditCardItem;
