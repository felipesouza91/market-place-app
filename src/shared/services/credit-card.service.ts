import { marketPlaceApiClient } from "../api/market-place";
import { CreditCardInterface } from "../interfaces/credit-card";
import { CreateCreditCardRequest } from "../interfaces/http/credit-card-request";
import { CreateCreditCardResponse } from "../interfaces/http/credit-card-response";

export async function getCreditCard(): Promise<CreditCardInterface[]> {
  const { data } =
    await marketPlaceApiClient.get<CreditCardInterface[]>("/credit-cards");
  return data;
}

export async function createCreditCard(
  body: CreateCreditCardRequest,
): Promise<CreateCreditCardResponse> {
  const { data } = await marketPlaceApiClient.post<CreateCreditCardResponse>(
    "/credit-cards",
    body,
  );
  return data;
}
