import { Body, Controller, Get, Post, Req } from "@nestjs/common";
import { TransactionsService } from "./transactions.service";
import { RequestMoneyDto, SendMoneyDto } from "./dto";

@Controller("transactions")
export class TransactionsController {
  constructor(private readonly transactions: TransactionsService) {}

  @Post("send")
  send(
    @Req() req: { user: { sub: string } },
    @Body() dto: SendMoneyDto
  ) {
    return this.transactions.sendMoney({
      senderId: req.user.sub,
      amountPiasters: dto.amountPiasters,
      recipientPhoneNumber: dto.recipientPhoneNumber,
      recipientQrPayload: dto.recipientQrPayload
    });
  }

  @Post("request")
  request(
    @Req() req: { user: { sub: string } },
    @Body() dto: RequestMoneyDto
  ) {
    return this.transactions.requestMoney({
      requesterId: req.user.sub,
      amountPiasters: dto.amountPiasters,
      fromPhoneNumber: dto.fromPhoneNumber,
      fromQrPayload: dto.fromQrPayload
    });
  }

  @Get("history")
  history(@Req() req: { user: { sub: string } }) {
    return this.transactions.history(req.user.sub);
  }
}

