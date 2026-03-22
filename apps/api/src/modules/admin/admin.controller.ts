import { Body, Controller, Get, Post, Query, Req } from "@nestjs/common";
import { AdminService } from "./admin.service";

@Controller("admin")
export class AdminController {
  constructor(private readonly admin: AdminService) {}

  @Get("metrics/overview")
  overview() {
    return this.admin.getOverview();
  }

  @Get("transactions/daily")
  daily(@Query("date") date?: string) {
    const requestedDate = date ?? new Date().toISOString().slice(0, 10);
    return this.admin.getDailyTransactions(requestedDate);
  }

  @Get("wallets")
  wallets() {
    return this.admin.getWalletBalances();
  }

  @Get("fraud/flags")
  fraudFlags() {
    return this.admin.getFraudFlags();
  }

  @Post("fraud/freeze")
  freeze(
    @Req() req: { user: { sub: string } },
    @Body() body: { userId: string; reason: string }
  ) {
    return this.admin.freezeAccount(req.user.sub, body.userId, body.reason);
  }

  @Post("referrals/reward")
  reward(
    @Req() req: { user: { sub: string } },
    @Body() body: { referralId: string; amountPiasters: number }
  ) {
    return this.admin.rewardReferral(
      req.user.sub,
      body.referralId,
      body.amountPiasters
    );
  }
}

