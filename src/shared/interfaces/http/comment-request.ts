export interface CreateCommentRequest {
  content: string;
  productId: number;
  rating: number;
}

export interface UpdateCommentRequest {
  content: string;
  rating: number;
}
