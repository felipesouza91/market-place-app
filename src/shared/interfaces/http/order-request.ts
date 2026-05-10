export interface SubmitOrderItemRequest {
  productId: number;
  quantity: number;
}

export interface SubmitOrderRequest {
  creditCardId: number;
  items: SubmitOrderItemRequest[];
}
