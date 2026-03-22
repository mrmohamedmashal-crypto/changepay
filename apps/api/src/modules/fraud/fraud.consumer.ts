import { Injectable, OnModuleInit } from "@nestjs/common";
import { RabbitService } from "../../infrastructure/queue/rabbit.service";
import { FraudService } from "./fraud.service";

@Injectable()
export class FraudConsumer implements OnModuleInit {
  constructor(
    private readonly rabbit: RabbitService,
    private readonly fraud: FraudService
  ) {}

  async onModuleInit(): Promise<void> {
    await this.rabbit.consume("fraud_checks", async (payload) => {
      await this.fraud.evaluateTransaction({
        transactionId: String(payload.transactionId),
        senderId: String(payload.senderId),
        recipientId: String(payload.recipientId),
        amountPiasters: Number(payload.amountPiasters)
      });
    });
  }
}

