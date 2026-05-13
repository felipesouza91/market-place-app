import * as yup from "yup";

export const profileScheme: yup.ObjectSchema<{
  name: string;
  email: string;
  phone: string;
  password?: string;
  newPassword?: string;
}> = yup.object().shape({
  name: yup.string().required("Name is required"),
  email: yup.string().email("Invalid email").required("Email is required"),
  password: yup
    .string()
    .optional()
    .min(6, "Password must be at least 6 characters"),
  newPassword: yup
    .string()
    .optional()
    .min(6, "Password must be at least 6 characters"),
  phone: yup
    .string()
    .required("Phone number is required")
    .matches(/^\d{11}$/, "Telefone deve ter 11 dígitos. (DDD + número)"),
});

export type ProfileFormData = yup.InferType<typeof profileScheme>;
