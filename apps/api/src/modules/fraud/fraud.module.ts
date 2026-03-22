import { Module } from "@nestjs/common";
import { FraudService } from "./fraud.service";
import { FraudConsumer } from "./fraud.consumer";
import { DbModule } from "../../infrastructure/db/db.module";
import { RabbitModule } from "../../infrastructure/queue/rabbit.module";

@Module({
  imports: [DbModule, RabbitModule],
  providers: [FraudService, FraudConsumer],
  exports: [FraudService]
})
export class FraudModule {}

