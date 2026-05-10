import { CreditCardInterface } from "@/shared/interfaces/credit-card";
import { format } from "date-fns";
export const useCreditCardItem = (creditCard: CreditCardInterface) => {
  const formatedExpirationDate = format(creditCard.expirationDate, "MM/yyyy");
  const formatedCardNumber = creditCard.number.slice(-4);
  return { creditCard, formatedExpirationDate, formatedCardNumber };
};
