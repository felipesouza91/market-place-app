export interface ProductCategory {
  id: number;
  name: string;
}

export interface ProductInterface {
  id: number;
  value: string;
  name: string;
  description: string;
  photo?: string;
  height: string;
  width: string;
  weight: string;
  averageRating: number;
  views: number;
  ratingCount: number;
  categoryId: number;
  category: ProductCategory;
  createdAt: string;
  updatedAt: string;
  deletedAt: string;
}

export interface ProductComment {
  id: number;
  content: string;
  productId: number;
  userId: string;
  createdAt: string;
  user: CommentUser;
}

export interface CommentUser {
  id: number;
  name: string;
  email: string;
  avatar: {
    url?: string;
  };
  rating: {
    value: number;
  };
}

export interface FavoriteProduct {
  id: number;
  productId: number;
  product: string;
  createdAt: string;
}
