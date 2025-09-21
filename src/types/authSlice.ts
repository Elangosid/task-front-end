export interface User {
  id: string;
  name: string;
  email: string;
  role: string; 
}

export interface AuthState {
  user: User | null;
  token: string | null;
  role: string | null;
  status: "idle" | "loading" | "succeeded" | "failed";
  error: string | null;
}

export interface AuthResponse {
  user: User;
  token: string;
  role: string;
}