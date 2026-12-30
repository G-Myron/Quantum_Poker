import { createHash, randomBytes, randomUUID } from "crypto";
import type { NextFunction, Request, Response } from "express";
import { SESSION_COOKIE, SESSION_TOKEN_BYTES } from "../constants/constants.ts";
import type { PlayerId } from "../types/index.ts";

export type Session = {
  playerId: PlayerId;
};

// Only a hash of the cookie token is stored, so the raw secret never lives in memory.
const sessions = new Map<string, Session>();

const hashToken = (token: string): string =>
  createHash("sha256").update(token).digest("hex");

export function createSession(): { token: string; session: Session } {
  const token = randomBytes(SESSION_TOKEN_BYTES).toString("base64url");
  const session: Session = { playerId: randomUUID() };
  sessions.set(hashToken(token), session);
  return { token, session };
}

export function getSession(token: string | undefined): Session | undefined {
  if (!token) return undefined;
  return sessions.get(hashToken(token));
}

export function parseCookies(header: string | undefined): Record<string, string> {
  const cookies: Record<string, string> = {};
  if (!header) return cookies;

  for (const part of header.split(";")) {
    const separator = part.indexOf("=");
    if (separator === -1) continue;

    const name = part.slice(0, separator).trim();
    if (!name) continue;

    const rawValue = part.slice(separator + 1).trim();
    try {
      cookies[name] = decodeURIComponent(rawValue);
    } catch {
      cookies[name] = rawValue;
    }
  }
  return cookies;
}

// Gives every browser a stable, HttpOnly session cookie. It has no expiry, so
// the browser drops it when the session ends.
export function ensureSession(req: Request, res: Response, next: NextFunction): void {
  const token = parseCookies(req.headers.cookie)[SESSION_COOKIE];
  const existing = getSession(token);

  if (existing) {
    res.locals.session = existing;
    next();
    return;
  }

  const { token: newToken, session } = createSession();
  res.cookie(SESSION_COOKIE, newToken, {
    httpOnly: true,
    secure: req.secure,
    sameSite: "strict",
    path: "/",
  });
  res.locals.session = session;
  next();
}
