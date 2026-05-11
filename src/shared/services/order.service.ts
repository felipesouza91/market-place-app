import { marketPlaceApiClient } from "../api/market-place";
import { SubmitOrderRequest } from "../interfaces/http/order-request";
import {
  GetOrdersResponse,
  SubmitOrderResponse,
} from "../interfaces/http/order-response";

export async function submitOrder(
  body: SubmitOrderRequest,
): Promise<SubmitOrderResponse> {
  const { data } = await marketPlaceApiClient.post<SubmitOrderResponse>(
    "/orders",
    body,
  );
  return data;
}

export async function loadOrders(): Promise<GetOrdersResponse> {
  const { data } = await marketPlaceApiClient.get<GetOrdersResponse>("/orders");
  return data;
}
