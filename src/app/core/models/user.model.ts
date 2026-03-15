export interface User {

id: number

name: string

email: string

role: string

}


export enum UserRole {
  EMPLOYEE = 'EMPLOYEE',
  MANAGER = 'MANAGER',
  ADMIN = 'ADMIN'
}

export interface UserLoginRequest {
  email: string;
  password: string;
}

export interface UserSignupRequest {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
  department: string;
  role: UserRole;
}

export interface AuthResponse {
  token: string;
  user: User;
  expiresIn: number;
}
