import { Body, Controller, Get, Post, Req } from "@nestjs/common";
import { WalletsService } from "./wallets.service";

@Controller("wallets")
export class WalletsController {
  constructor(private readonly wallets: WalletsService) {}

  @Get("me")
  async getWallet(@Req() req: { user: { sub: string } }) {
    const wallet = await this.wallets.getWallet(req.user.sub);
    return {
      walletId: wallet.id,
      balancePiasters: wallet.balance_piastres,
      currency: wallet.currency
    };
  }

  @Post("add")
  async addFunds(
    @Req() req: { user: { sub: string } },
    @Body()
    body: {
      amountPiasters: number;
      externalReference: string;
    }
  ) {
    return this.wallets.addFunds(
      req.user.sub,
      body.amountPiasters,
      body.externalReference
    );
  }

  @Post("withdraw")
  async withdrawFunds(
    @Req() req: { user: { sub: string } },
    @Body()
    body: {
      amountPiasters: number;
      externalWallet: string;
    }
  ) {
    return this.wallets.withdrawFunds(
      req.user.sub,
      body.amountPiasters,
      body.externalWallet
    );
  }

  @Get("qr")
  getQr(@Req() req: { user: { sub: string } }) {
    return {
      qrPayload: `changepay:user:${req.user.sub}`,
      userId: req.user.sub
    };
  }
}

