import * as Yup from "yup";
import type { Client } from "../../types/client";
import type { InputI } from "../../types/genrale";

export const clientInputs: InputI<Client>[] = [
  { id: "name", label: "Client Name", type: "text", placeholder: "John Doe" },
  {
    id: "email",
    label: "Email",
    type: "email",
    placeholder: "client@example.com",
  },
  {
    id: "phone",
    label: "Phone Number",
    type: "text",
    placeholder: "222-333-4444",
  },
  { id: "company", label: "Company", type: "text", placeholder: "HealthPlus" },
];
export const ClientSchema = Yup.object({
  name: Yup.string()
    .required("Client name is required")
    .min(3, "Name must be at least 3 characters"),
  email: Yup.string()
    .email("Invalid email format")
    .required("Email is required"),
  phone: Yup.string()
    .required("Phone number is required")
    .matches(/^[0-9\-+()\s]*$/, "Invalid phone number"),
  company: Yup.string().required("Company name is required"),
});
export const clientDS: Client = {
  id: 0,
  name: "",
  email: "",
  phone: "",
  company: "",
  addedBy: "",
  dateAdded: "",
};
