import { IsNotEmpty, IsString, Matches } from "class-validator";

export class SignUpDto {
  @IsString()
  @IsNotEmpty()
  @Matches(/^\+\d{8,15}$/)
  phoneNumber!: string;
}

export class VerifyOtpDto {
  @IsString()
  @IsNotEmpty()
  phoneNumber!: string;

  @IsString()
  @IsNotEmpty()
  otpRequestId!: string;

  @IsString()
  @IsNotEmpty()
  @Matches(/^\d{6}$/)
  code!: string;
}

