import * as Yup from "yup";
import type { InputI, LoginPayload } from "../../types/genrale";

export const loginInputs: InputI<LoginPayload>[] = [
  {
    id: "email",
    label: "Email",
    type: "email",
    placeholder: "you@example.com",
  },
  {
    id: "password",
    label: "Password",
    type: "password",
    placeholder: "••••••••",
  },
];
export const loginDS: LoginPayload = {
  email: "",
  password: "",
};

export const LoginSchema = Yup.object({
  email: Yup.string()
    .email("Invalid email format")
    .required("Email is required"),

  password: Yup.string()
    .required("Password is required")
    .min(6, "Password must be at least 6 characters"),
});
