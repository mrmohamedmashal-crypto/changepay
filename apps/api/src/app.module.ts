import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { APP_GUARD } from "@nestjs/core";
import { DbModule } from "./infrastructure/db/db.module";
import { RedisModule } from "./infrastructure/cache/redis.module";
import { RabbitModule } from "./infrastructure/queue/rabbit.module";
import { AuthModule } from "./modules/auth/auth.module";
import { UsersModule } from "./modules/users/users.module";
import { WalletsModule } from "./modules/wallets/wallets.module";
import { TransactionsModule } from "./modules/transactions/transactions.module";
import { MerchantsModule } from "./modules/merchants/merchants.module";
import { AdminModule } from "./modules/admin/admin.module";
import { ReferralsModule } from "./modules/referrals/referrals.module";
import { FraudModule } from "./modules/fraud/fraud.module";
import { JwtGuard } from "./common/jwt.guard";
import { RateLimitGuard } from "./common/rate-limit.guard";

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    DbModule,
    RedisModule,
    RabbitModule,
    AuthModule,
    UsersModule,
    WalletsModule,
    TransactionsModule,
    MerchantsModule,
    AdminModule,
    ReferralsModule,
    FraudModule
  ],
  providers: [
    { provide: APP_GUARD, useClass: RateLimitGuard },
    { provide: APP_GUARD, useClass: JwtGuard }
  ]
})
export class AppModule {}

