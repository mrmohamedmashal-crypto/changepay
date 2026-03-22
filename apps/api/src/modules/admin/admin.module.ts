import { Module } from "@nestjs/common";
import { AdminController } from "./admin.controller";
import { AdminService } from "./admin.service";
import { DbModule } from "../../infrastructure/db/db.module";
import { WalletsModule } from "../wallets/wallets.module";

@Module({
  imports: [DbModule, WalletsModule],
  controllers: [AdminController],
  providers: [AdminService]
})
export class AdminModule {}

