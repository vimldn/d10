import 'dotenv/config';
import { z } from 'zod';

const baseSchema = z.object({
  PORT: z.coerce.number().default(3000),
  ADMIN_PASSWORD: z.string().min(1),

  DATABASE_URL: z.string().min(1),
  REDIS_URL: z.string().min(1),

  // Optional for web build/runtime (worker will validate separately)
  DROPLIST_URL: z.string().optional(),

  EPP_HOST: z.string().optional(),
  EPP_PORT: z.coerce.number().optional(),
  EPP_CLIENT_CERT_PATH: z.string().optional(),
  EPP_CLIENT_KEY_PATH: z.string().optional(),
  EPP_CA_PATH: z.string().optional(),
  EPP_USERNAME: z.string().optional(),
  EPP_PASSWORD: z.string().optional(),
  EPP_TAG: z.string().optional(),

  FIRE_RETRY_MS: z.coerce.number().optional(),
  FIRE_RETRY_STEPS_MS: z.string().optional(),

  DEFAULT_REGISTRANT_CONTACT_ID: z.string().optional(),
  DEFAULT_ADMIN_CONTACT_ID: z.string().optional(),
  DEFAULT_TECH_CONTACT_ID: z.string().optional(),
  DEFAULT_NAMESERVERS: z.string().optional(),
  DEFAULT_PERIOD_YEARS: z.coerce.number().optional()
});

export type AppConfig = z.infer<typeof baseSchema>;

/**
 * Web-safe config: only requires DB/Redis/Admin password.
 * This prevents Vercel builds failing if worker-only env vars aren't set.
 */
export const config: AppConfig = baseSchema.parse(process.env);
