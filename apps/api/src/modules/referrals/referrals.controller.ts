import { Body, Controller, Get, Post, Req } from "@nestjs/common";
import { ReferralsService } from "./referrals.service";

@Controller("referrals")
export class ReferralsController {
  constructor(private readonly referrals: ReferralsService) {}

  @Post("create")
  create(
    @Req() req: { user: { sub: string } },
    @Body() body: { refereePhoneNumber: string }
  ) {
    return this.referrals.createReferral(req.user.sub, body.refereePhoneNumber);
  }

  @Get("me")
  list(@Req() req: { user: { sub: string } }) {
    return this.referrals.listForUser(req.user.sub);
  }
}

