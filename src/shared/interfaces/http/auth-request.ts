export interface UpdateProfileRequest {
  name: string;
  email: string;
  phone: string;
  password?: string;
  newPassword?: string;
}
