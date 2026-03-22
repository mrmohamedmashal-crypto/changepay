import { Body, Controller, Post } from "@nestjs/common";
import { AuthService } from "./auth.service";
import { SignUpDto, VerifyOtpDto } from "./dto";
import { Public } from "../../common/public.decorator";

@Controller("auth")
export class AuthController {
  constructor(private readonly auth: AuthService) {}

  @Public()
  @Post("signup")
  requestOtp(@Body() dto: SignUpDto) {
    return this.auth.requestOtp(dto.phoneNumber);
  }

  @Public()
  @Post("verify-otp")
  verifyOtp(@Body() dto: VerifyOtpDto) {
    return this.auth.verifyOtp(dto.phoneNumber, dto.otpRequestId, dto.code);
  }
}

