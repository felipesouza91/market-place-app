export interface UserInterface {
  id: number;
  name: string;
  email: string;
  avatarUrl: string;
  phone: string;
  createdAt: Date;
  updatedAt?: Date;
  deletedAt?: Date;
}
