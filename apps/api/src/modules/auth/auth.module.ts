import { Module } from "@nestjs/common";
import { JwtModule } from "@nestjs/jwt";
import { AuthController } from "./auth.controller";
import { AuthService } from "./auth.service";
import { DbModule } from "../../infrastructure/db/db.module";
import { UsersModule } from "../users/users.module";
import { WalletsModule } from "../wallets/wallets.module";

@Module({
  imports: [DbModule, UsersModule, WalletsModule, JwtModule.register({})],
  controllers: [AuthController],
  providers: [AuthService],
  exports: [JwtModule]
})
export class AuthModule {}

