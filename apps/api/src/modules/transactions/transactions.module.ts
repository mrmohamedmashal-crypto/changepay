import { Module } from "@nestjs/common";
import { TransactionsController } from "./transactions.controller";
import { TransactionsService } from "./transactions.service";
import { DbModule } from "../../infrastructure/db/db.module";
import { UsersModule } from "../users/users.module";
import { WalletsModule } from "../wallets/wallets.module";
import { RabbitModule } from "../../infrastructure/queue/rabbit.module";

@Module({
  imports: [DbModule, UsersModule, WalletsModule, RabbitModule],
  controllers: [TransactionsController],
  providers: [TransactionsService],
  exports: [TransactionsService]
})
export class TransactionsModule {}

