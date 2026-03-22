import { Module } from "@nestjs/common";
import { ReferralsController } from "./referrals.controller";
import { ReferralsService } from "./referrals.service";
import { DbModule } from "../../infrastructure/db/db.module";
import { UsersModule } from "../users/users.module";

@Module({
  imports: [DbModule, UsersModule],
  controllers: [ReferralsController],
  providers: [ReferralsService]
})
export class ReferralsModule {}

