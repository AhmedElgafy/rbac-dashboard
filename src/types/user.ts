export interface User {
  id: number;
  name: string;
  email: string;
  password: string; // ⚠️ For demo only, never store plain passwords in production
  role: Role;
  photo: string;
  phone: string;
}
export type Role = "Manager" | "HR" | "Sales";
