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
