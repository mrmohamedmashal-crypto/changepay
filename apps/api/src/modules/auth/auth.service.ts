import { Injectable, UnauthorizedException } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import { ConfigService } from "@nestjs/config";
import bcrypt from "bcryptjs";
import { DbService } from "../../infrastructure/db/db.service";
import { UsersService } from "../users/users.service";
import { WalletsService } from "../wallets/wallets.service";
import { createId } from "../../common/ids";

@Injectable()
export class AuthService {
  constructor(
    private readonly db: DbService,
    private readonly users: UsersService,
    private readonly wallets: WalletsService,
    private readonly jwt: JwtService,
    private readonly config: ConfigService
  ) {}

  async requestOtp(phoneNumber: string): Promise<{
    otpRequestId: string;
    devOtp: string;
    expiresInSeconds: number;
  }> {
    const otpRequestId = createId("otp");
    const devOtp = String(Math.floor(100000 + Math.random() * 900000));
    const codeHash = await bcrypt.hash(devOtp, 8);
    const expiresInSeconds = 300;

    await this.db.query(
      `INSERT INTO otps (id, phone_number, code_hash, expires_at)
       VALUES ($1, $2, $3, NOW() + ($4 || ' seconds')::interval)`,
      [otpRequestId, phoneNumber, codeHash, expiresInSeconds]
    );

    return { otpRequestId, devOtp, expiresInSeconds };
  }

  async verifyOtp(phoneNumber: string, otpRequestId: string, code: string) {
    const result = await this.db.query<{
      id: string;
      code_hash: string;
      expires_at: Date;
    }>(
      `SELECT id, code_hash, expires_at
       FROM otps
       WHERE id = $1 AND phone_number = $2`,
      [otpRequestId, phoneNumber]
    );

    const otp = result.rows[0];
    if (!otp) {
      throw new UnauthorizedException("OTP not found");
    }
    if (otp.expires_at.getTime() < Date.now()) {
      throw new UnauthorizedException("OTP expired");
    }
    const valid = await bcrypt.compare(code, otp.code_hash);
    if (!valid) {
      throw new UnauthorizedException("Invalid OTP");
    }

    let user = await this.users.getByPhone(phoneNumber);
    if (!user) {
      user = await this.users.createUser(phoneNumber, "USER");
      await this.wallets.ensureWallet(user.id);
    }

    const payload = {
      sub: user.id,
      phoneNumber: user.phone_number,
      role: user.role
    };
    const accessToken = await this.jwt.signAsync(payload, {
      secret: this.config.get<string>("JWT_SECRET"),
      expiresIn: this.config.get<string>("JWT_EXPIRES_IN") ?? "1d"
    });

    return {
      accessToken,
      user: { id: user.id, phoneNumber: user.phone_number, role: user.role }
    };
  }
}

