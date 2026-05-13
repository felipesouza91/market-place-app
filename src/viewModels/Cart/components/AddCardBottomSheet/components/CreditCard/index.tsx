import React from "react";
import { FocusedField } from "../../useAddCardBottomSheet.viewModel";
import CreditCardView from "./CreditCard.view";
import { useCreditCard } from "./useCreditCard.viewModel";

interface CreditCardParams {
  isFlipped: boolean;
  focusedField?: FocusedField;
  creditCard: { number: string; name: string; expiry: string; cvv: string };
}

const CreditCard: React.FC<CreditCardParams> = ({
  isFlipped,
  focusedField,
  creditCard,
}) => {
  const viewModel = useCreditCard(isFlipped);
  return (
    <CreditCardView
      {...viewModel}
      focusedField={focusedField}
      creditCard={creditCard}
    />
  );
};

export default CreditCard;
