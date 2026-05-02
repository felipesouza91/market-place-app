export interface CreateCommentResponse {
  message: string;
  ratingApplied: boolean;
}

export interface GetCommentUserResponse {
  comment: CommentInterface;
  rating: number;
}

export interface CommentInterface {
  id: number;
  content: string;
  user: UserCommentInterface;
  createdAt: string;
  updatedAt: string;
}

export interface UserCommentInterface {
  id: number;
  name: string;
}

export interface UpdateCommentResponse {
  message: string;
  ratingUpdated: boolean;
  comment: CommentInterface;
}
