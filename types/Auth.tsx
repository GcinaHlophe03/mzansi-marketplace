export type LoginDto = {
  email: string;
  password: string;
};

export type RegisterDto = {
  username: string;
  email: string;
  password: string;
  role: "User" | "BusinessOwner";
};

export type AuthResponseDto = {
  token: string;
  role: string;
  userId: string;
  username: string;
  email: string;
};