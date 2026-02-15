// Shared utilities for multi-tenant B2B SaaS

import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';

// JWT Token Management
export class TokenService {
  private static JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';
  private static JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '7d';

  static generateToken(payload: { userId: string; tenantId: string; role: string }): string {
    return jwt.sign(payload, this.JWT_SECRET, { expiresIn: this.JWT_EXPIRES_IN });
  }

  static verifyToken(token: string): any {
    try {
      return jwt.verify(token, this.JWT_SECRET);
    } catch (error) {
      throw new Error('Invalid token');
    }
  }

  static generateRefreshToken(payload: { userId: string; tenantId: string }): string {
    return jwt.sign(payload, this.JWT_SECRET, { expiresIn: '30d' });
  }
}

// Password Hashing
export class PasswordService {
  static async hash(password: string): Promise<string> {
    return bcrypt.hash(password, 10);
  }

  static async compare(password: string, hash: string): Promise<boolean> {
    return bcrypt.compare(password, hash);
  }
}

// Multi-tenant context extraction
export class TenantService {
  static extractTenantId(request: any): string {
    // Extract from subdomain: company.skillswap.live
    const host = request.headers.host || '';
    const subdomain = host.split('.')[0];
    
    // Or from custom domain mapping (requires database lookup)
    // Or from JWT token
    const token = request.headers.authorization?.replace('Bearer ', '');
    if (token) {
      try {
        const decoded = TokenService.verifyToken(token);
        return decoded.tenantId;
      } catch (error) {
        // Fall through to subdomain
      }
    }
    
    return subdomain;
  }

  static validateTenantAccess(userTenantId: string, resourceTenantId: string): boolean {
    return userTenantId === resourceTenantId;
  }
}

// Error handling
export class AppError extends Error {
  constructor(
    public statusCode: number,
    public message: string,
    public code?: string
  ) {
    super(message);
    this.name = 'AppError';
  }
}

export class ValidationError extends AppError {
  constructor(message: string) {
    super(400, message, 'VALIDATION_ERROR');
  }
}

export class UnauthorizedError extends AppError {
  constructor(message = 'Unauthorized') {
    super(401, message, 'UNAUTHORIZED');
  }
}

export class ForbiddenError extends AppError {
  constructor(message = 'Forbidden') {
    super(403, message, 'FORBIDDEN');
  }
}

export class NotFoundError extends AppError {
  constructor(message = 'Resource not found') {
    super(404, message, 'NOT_FOUND');
  }
}

// Logger
export class Logger {
  static info(message: string, meta?: any) {
    console.log(\[INFO] \ - \\, meta || '');
  }

  static error(message: string, error?: any) {
    console.error(\[ERROR] \ - \\, error || '');
  }

  static warn(message: string, meta?: any) {
    console.warn(\[WARN] \ - \\, meta || '');
  }

  static debug(message: string, meta?: any) {
    if (process.env.NODE_ENV === 'development') {
      console.debug(\[DEBUG] \ - \\, meta || '');
    }
  }
}

// Response formatter
export class ResponseFormatter {
  static success<T>(data: T, meta?: any) {
    return {
      success: true,
      data,
      meta
    };
  }

  static error(message: string, code?: string, statusCode = 500) {
    return {
      success: false,
      error: {
        code: code || 'INTERNAL_ERROR',
        message
      }
    };
  }

  static paginated<T>(data: T[], page: number, limit: number, total: number) {
    return {
      success: true,
      data,
      meta: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit)
      }
    };
  }
}

// Validation helpers
export class Validator {
  static isEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  static isStrongPassword(password: string): boolean {
    // At least 8 chars, 1 uppercase, 1 lowercase, 1 number
    return password.length >= 8 && 
           /[A-Z]/.test(password) && 
           /[a-z]/.test(password) && 
           /[0-9]/.test(password);
  }

  static isValidSubdomain(subdomain: string): boolean {
    const subdomainRegex = /^[a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?$/;
    return subdomainRegex.test(subdomain);
  }
}

// Rate limiting helper
export class RateLimiter {
  private static limits: Map<string, { count: number; resetAt: number }> = new Map();

  static check(key: string, maxRequests = 100, windowMs = 60000): boolean {
    const now = Date.now();
    const limit = this.limits.get(key);

    if (!limit || now > limit.resetAt) {
      this.limits.set(key, { count: 1, resetAt: now + windowMs });
      return true;
    }

    if (limit.count >= maxRequests) {
      return false;
    }

    limit.count++;
    return true;
  }
}

// Pagination helper
export const paginate = (page: number, limit: number) => {
  const offset = (page - 1) * limit;
  return { offset, limit };
};

// Date helpers
export const addDays = (date: Date, days: number): Date => {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
};

export const addMonths = (date: Date, months: number): Date => {
  const result = new Date(date);
  result.setMonth(result.getMonth() + months);
  return result;
};
