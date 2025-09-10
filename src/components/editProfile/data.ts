import * as Yup from "yup";
import type { InputI } from "../../types/genrale";
import type { User } from "../../types/user";

export const userInputs: InputI<User>[] = [
  {
    id: "name",
    label: "User Name",
    type: "text",
    placeholder: "Enter full name",
  },
  {
    id: "phone",
    label: "Phone Number",
    type: "text",
    placeholder: "123-456-7890",
  },
];

export const UserSchema = Yup.object({
  name: Yup.string()
    .required("Name is required")
    .min(3, "Name must be at least 3 characters"),

  phone: Yup.string()
    .required("Phone number is required")
    .matches(/^[0-9\-+()\s]*$/, "Invalid phone number"),
});
export const userDS: User = {
  id: 0,
  name: "",
  email: "",
  password: "",
  role: "Manager",
  photo: "",
  phone: "",
};
