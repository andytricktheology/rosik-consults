/**
 * Astro Pages Function — POST /api/refer-a-debt (used by `astro dev` for
 * local development).
 *
 * In production the same endpoint is served by the Cloudflare Worker
 * (`src/worker.ts`); both call the shared handler in
 * `src/shared/refer-a-debt.ts`, so behaviour is identical.
 *
 * Environment variables: see FORM-SETUP.md.
 */
import { handleReferADebt, type ReferADebtEnv } from '../../src/shared/refer-a-debt';

export const onRequestPost = (context: { request: Request; env: unknown }) => {
  // wrangler Pages/Workers functions expose user variables under
  // `env.env` (a PlatformEnv); plain `astro dev` exposes them directly.
  // Normalize both shapes so dev and prod behave the same.
  const raw = context.env as
    | ReferADebtEnv
    | { env?: ReferADebtEnv; [key: string]: unknown };
  const env =
    raw && typeof raw === 'object' && 'env' in raw && raw.env
      ? raw.env
      : (raw as ReferADebtEnv);
  return handleReferADebt(context.request, env);
};
