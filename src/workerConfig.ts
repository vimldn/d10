import { z } from 'zod';
import { config } from '@/config';

const workerSchema = z.object({
  DROPLIST_URL: z.string().min(1),

  EPP_HOST: z.string().min(1),
  EPP_PORT: z.coerce.number().default(700),
  EPP_CLIENT_CERT_PATH: z.string().min(1),
  EPP_CLIENT_KEY_PATH: z.string().min(1),
  EPP_CA_PATH: z.string().min(1),
  EPP_USERNAME: z.string().min(1),
  EPP_PASSWORD: z.string().min(1),

  FIRE_RETRY_MS: z.coerce.number().default(2000),
  FIRE_RETRY_STEPS_MS: z.string().default("0,120,250,400,650,900,1200,1600"),

  DEFAULT_REGISTRANT_CONTACT_ID: z.string().min(1),
  DEFAULT_ADMIN_CONTACT_ID: z.string().min(1),
  DEFAULT_TECH_CONTACT_ID: z.string().min(1),
  DEFAULT_NAMESERVERS: z.string().min(1),
  DEFAULT_PERIOD_YEARS: z.coerce.number().default(1)
});

export const workerConfig = workerSchema.parse({
  DROPLIST_URL: config.DROPLIST_URL,
  EPP_HOST: config.EPP_HOST,
  EPP_PORT: config.EPP_PORT,
  EPP_CLIENT_CERT_PATH: config.EPP_CLIENT_CERT_PATH,
  EPP_CLIENT_KEY_PATH: config.EPP_CLIENT_KEY_PATH,
  EPP_CA_PATH: config.EPP_CA_PATH,
  EPP_USERNAME: config.EPP_USERNAME,
  EPP_PASSWORD: config.EPP_PASSWORD,
  FIRE_RETRY_MS: config.FIRE_RETRY_MS,
  FIRE_RETRY_STEPS_MS: config.FIRE_RETRY_STEPS_MS,
  DEFAULT_REGISTRANT_CONTACT_ID: config.DEFAULT_REGISTRANT_CONTACT_ID,
  DEFAULT_ADMIN_CONTACT_ID: config.DEFAULT_ADMIN_CONTACT_ID,
  DEFAULT_TECH_CONTACT_ID: config.DEFAULT_TECH_CONTACT_ID,
  DEFAULT_NAMESERVERS: config.DEFAULT_NAMESERVERS,
  DEFAULT_PERIOD_YEARS: config.DEFAULT_PERIOD_YEARS
});

export const retrySteps = workerConfig.FIRE_RETRY_STEPS_MS.split(',').map(s=>Number(s.trim())).filter(n=>Number.isFinite(n)&&n>=0);
export const defaultNameservers = workerConfig.DEFAULT_NAMESERVERS.split(',').map(s=>s.trim()).filter(Boolean);
