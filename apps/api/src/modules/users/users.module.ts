import { Module } from "@nestjs/common";
import { UsersService } from "./users.service";
import { DbModule } from "../../infrastructure/db/db.module";

@Module({
  imports: [DbModule],
  providers: [UsersService],
  exports: [UsersService]
})
export class UsersModule {}

