export interface Client {
  id: number;
  name: string;
  email: string;
  phone: string;
  company: string;
  addedBy: string;
  dateAdded: string; // ISO date string
}