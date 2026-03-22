import { Body, Controller, Get, Post, Req } from "@nestjs/common";
import { MerchantsService } from "./merchants.service";

@Controller("merchants")
export class MerchantsController {
  constructor(private readonly merchants: MerchantsService) {}

  @Post("register")
  register(
    @Req() req: { user: { sub: string } },
    @Body() body: { displayName: string }
  ) {
    return this.merchants.registerMerchant(req.user.sub, body.displayName);
  }

  @Post("pay")
  pay(
    @Req() req: { user: { sub: string } },
    @Body()
    body: { merchantCode: string; amountPiasters: number }
  ) {
    return this.merchants.payMerchant({
      payerId: req.user.sub,
      merchantCode: body.merchantCode,
      amountPiasters: body.amountPiasters
    });
  }

  @Get("me")
  profile(@Req() req: { user: { sub: string } }) {
    return { userId: req.user.sub };
  }
}

