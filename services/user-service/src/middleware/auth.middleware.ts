import { Request, Response, NextFunction } from 'express';
import { TokenService, TenantService, UnauthorizedError, ForbiddenError } from '@skillswap/common';

// Extend Express Request type
declare global {
  namespace Express {
    interface Request {
      user?: {
        userId: string;
        tenantId: string;
        role: string;
      };
      tenantId?: string;
    }
  }
}

export const authenticate = (req: Request, res: Response, next: NextFunction) => {
  try {
    const token = req.headers.authorization?.replace('Bearer ', '');
    
    if (!token) {
      throw new UnauthorizedError('No token provided');
    }

    const decoded = TokenService.verifyToken(token);
    req.user = {
      userId: decoded.userId,
      tenantId: decoded.tenantId,
      role: decoded.role
    };
    req.tenantId = decoded.tenantId;

    next();
  } catch (error) {
    next(new UnauthorizedError('Invalid or expired token'));
  }
};

export const requireRole = (...roles: string[]) => {
  return (req: Request, res: Response, next: NextFunction) => {
    if (!req.user) {
      return next(new UnauthorizedError('Authentication required'));
    }

    if (!roles.includes(req.user.role)) {
      return next(new ForbiddenError('Insufficient permissions'));
    }

    next();
  };
};

export const validateTenant = (req: Request, res: Response, next: NextFunction) => {
  try {
    const tenantId = TenantService.extractTenantId(req);
    
    if (!tenantId) {
      throw new UnauthorizedError('Tenant identification failed');
    }

    // Validate tenant from user token matches extracted tenant
    if (req.user && req.user.tenantId !== tenantId) {
      throw new ForbiddenError('Tenant access denied');
    }

    req.tenantId = tenantId;
    next();
  } catch (error) {
    next(error);
  }
};
