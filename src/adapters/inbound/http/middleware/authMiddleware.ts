import { NextFunction, Request, Response } from "express";
import { TokenService } from "../../../../application/ports/TokenService";
import { AppError } from "../../../../shared/errors/AppError";

export type AuthenticatedRequest = Request & {
  auth?: { userId: string; email: string };
};

export function authMiddleware(tokenService: TokenService) {
  return (req: AuthenticatedRequest, _res: Response, next: NextFunction) => {
    const header = req.header("authorization") || req.header("Authorization");
    if (!header) {
      return next(new AppError("UNAUTHORIZED", "Missing Authorization header", 401));
    }

    const match = /^Bearer (.+)$/.exec(header);
    if (!match) {
      return next(new AppError("UNAUTHORIZED", "Invalid Authorization header", 401));
    }

    const payload = tokenService.verifyAccessToken(match[1]);
    req.auth = { userId: payload.sub, email: payload.email };
    return next();
  };
}
