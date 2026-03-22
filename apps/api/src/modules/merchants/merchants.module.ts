import { Module } from "@nestjs/common";
import { MerchantsController } from "./merchants.controller";
import { MerchantsService } from "./merchants.service";
import { DbModule } from "../../infrastructure/db/db.module";
import { TransactionsModule } from "../transactions/transactions.module";

@Module({
  imports: [DbModule, TransactionsModule],
  controllers: [MerchantsController],
  providers: [MerchantsService]
})
export class MerchantsModule {}
