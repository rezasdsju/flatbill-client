export type UserRole =
  | "super-admin"
  | "flat-owner"
  | "tenant"
  | "caretaker"
  | "association-admin"

export interface IUser {
  _id: string;
  name: string;
  email: string;
  emailVerified: boolean;
  role: UserRole;
  image?: string | null;
  phone?: string | null;
  address?: string | null;
  createdAt: string;
  updatedAt?: string;
}