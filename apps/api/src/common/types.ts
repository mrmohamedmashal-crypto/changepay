export type JwtUser = {
  sub: string;
  phoneNumber: string;
  role: "USER" | "MERCHANT" | "ADMIN";
};

