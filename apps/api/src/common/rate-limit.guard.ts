import {
  CanActivate,
  ExecutionContext,
  Injectable,
  TooManyRequestsException
} from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { RedisService } from "../infrastructure/cache/redis.service";

@Injectable()
export class RateLimitGuard implements CanActivate {
  constructor(
    private readonly redis: RedisService,
    private readonly config: ConfigService
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest();
    const ip = request.ip ?? "unknown";
    const path = request.route?.path ?? request.url ?? "unknown";

    const windowSeconds = Number(
      this.config.get<string>("RATE_LIMIT_WINDOW_SECONDS") ?? 60
    );
    const maxRequests = Number(
      this.config.get<string>("RATE_LIMIT_MAX_REQUESTS") ?? 60
    );

    const key = `rl:${ip}:${path}`;
    const current = await this.redis.incr(key);
    if (current === 1) {
      await this.redis.expire(key, windowSeconds);
    }
    if (current > maxRequests) {
      throw new TooManyRequestsException("Rate limit exceeded");
    }
    return true;
  }
}

