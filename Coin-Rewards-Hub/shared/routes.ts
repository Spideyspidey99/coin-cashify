import { z } from 'zod';
import { tasks, userTasks, withdrawals } from './schema';

export const errorSchemas = {
  validation: z.object({
    message: z.string(),
    field: z.string().optional(),
  }),
  notFound: z.object({
    message: z.string(),
  }),
  internal: z.object({
    message: z.string(),
  }),
  unauthorized: z.object({
    message: z.string(),
  }),
};

export const api = {
  profile: {
    get: {
      method: 'GET' as const,
      path: '/api/profile' as const,
      responses: {
        200: z.object({
          id: z.string(),
          email: z.string().nullable(),
          firstName: z.string().nullable(),
          lastName: z.string().nullable(),
          profileImageUrl: z.string().nullable(),
          coins: z.number(),
          referralCode: z.string().nullable(),
          referredBy: z.string().nullable(),
          totalReferrals: z.number(),
        }),
        401: errorSchemas.unauthorized,
      },
    },
  },
  ads: {
    list: {
      method: 'GET' as const,
      path: '/api/ads' as const,
      responses: {
        200: z.array(z.custom<typeof tasks.$inferSelect>()),
      },
    }
  },
  tasks: {
    list: {
      method: 'GET' as const,
      path: '/api/tasks' as const,
      responses: {
        200: z.array(z.custom<typeof tasks.$inferSelect>()),
      },
    },
    complete: {
      method: 'POST' as const,
      path: '/api/tasks/:id/complete' as const,
      responses: {
        200: z.object({
          success: z.boolean(),
          message: z.string(),
          coinsEarned: z.number(),
        }),
        400: errorSchemas.validation,
        401: errorSchemas.unauthorized,
        404: errorSchemas.notFound,
      }
    }
  },
  withdrawals: {
    list: {
      method: 'GET' as const,
      path: '/api/withdrawals' as const,
      responses: {
        200: z.array(z.custom<typeof withdrawals.$inferSelect>()),
        401: errorSchemas.unauthorized,
      },
    },
    create: {
      method: 'POST' as const,
      path: '/api/withdrawals' as const,
      input: z.object({
        amount: z.number().min(100), // Min withdrawal
      }),
      responses: {
        201: z.custom<typeof withdrawals.$inferSelect>(),
        400: errorSchemas.validation,
        401: errorSchemas.unauthorized,
      }
    }
  }
};

export function buildUrl(path: string, params?: Record<string, string | number>): string {
  let url = path;
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (url.includes(`:${key}`)) {
        url = url.replace(`:${key}`, String(value));
      }
    });
  }
  return url;
}
