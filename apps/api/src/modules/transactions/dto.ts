import { IsInt, IsNotEmpty, IsOptional, IsString, Min } from "class-validator";

export class SendMoneyDto {
  @IsInt()
  @Min(1)
  amountPiasters!: number;

  @IsOptional()
  @IsString()
  recipientPhoneNumber?: string;

  @IsOptional()
  @IsString()
  recipientQrPayload?: string;
}

export class RequestMoneyDto {
  @IsInt()
  @Min(1)
  amountPiasters!: number;

  @IsOptional()
  @IsString()
  fromPhoneNumber?: string;

  @IsOptional()
  @IsString()
  fromQrPayload?: string;
}

