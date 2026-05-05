import { CreditCardInterface } from "../credit-card";

export interface CreateCreditCardResponse {
  success: boolean;
  message: string;
  data: Omit<CreditCardInterface, "deletedAt">;
}
