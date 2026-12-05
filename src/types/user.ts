// Shared user and session types.
export type Role = "admin" | "hr" | "employee";

export type SessionUser = {
  id: string;
  fullName: string;
  email: string;
  role: Role;
};
