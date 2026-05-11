import { OrderInterface } from "../order";

export interface SubmitOrderItemResponse {
  id: number;
  productId: number;
  quantity: number;
  totalPrice: number;
}

export interface SubmitOrderResponse {
  message: string;
  ordersCount: number;
  orders: SubmitOrderItemResponse[];
}

export interface GetOrdersResponse {
  totalOrders: number;
  orders: OrderInterface[];
}
