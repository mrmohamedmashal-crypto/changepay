import crypto from "crypto";

export function createId(prefix: string): string {
  const value = crypto.randomBytes(6).toString("hex");
  return `${prefix}_${value}`;
}

