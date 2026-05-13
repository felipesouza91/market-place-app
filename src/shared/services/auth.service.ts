import { getBaseUrl, marketPlaceApiClient } from "../api/market-place";
import { UpdateProfileRequest } from "../interfaces/http/auth-request";
import {
  AuthResponse,
  UpdateProfileResponse,
} from "../interfaces/http/auth-response";
import { LoginHttpParam } from "../interfaces/http/login";
import { RegisterHttpParam } from "../interfaces/http/register";
import { UploadAvatarResponse } from "../interfaces/http/upload-avatar";

export const register = async (params: RegisterHttpParam) => {
  const response = await marketPlaceApiClient.post<AuthResponse>(
    "/auth/register",
    params,
  );
  return response.data;
};

export const login = async (userData: LoginHttpParam) => {
  const { data } = await marketPlaceApiClient.post<AuthResponse>(
    "/auth/login",
    userData,
  );
  return data;
};

export const uploadAvatar = async (avatarUri: string) => {
  const formData = new FormData();
  formData.append("avatar", {
    uri: avatarUri,
    type: "image/jpeg",
    name: "avatar.jpeg",
  } as unknown as Blob);
  const { data } = await marketPlaceApiClient.post<UploadAvatarResponse>(
    "/user/avatar",
    formData,
    { headers: { "Content-Type": "multipart/form-data" } },
  );
  data.url = `${getBaseUrl()}${data.url}`;
  return data;
};

export const updateProfile = async (
  requestData: UpdateProfileRequest,
): Promise<UpdateProfileResponse> => {
  const { data } = await marketPlaceApiClient.put("/user", requestData);
  return data;
};
