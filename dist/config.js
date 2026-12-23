import z from 'zod';
export const envSchema = z.object({
    GOOGLE_CLIENT_IDS: z
        .string()
        .transform((value) => value
        .split(',')
        .map((id) => id.trim())
        .filter(Boolean))
        .pipe(z.array(z.string()).min(1)),
    GOOGLE_JWKS_URL: z
        .url()
        .default('https://www.googleapis.com/oauth2/v3/certs'),
});
//# sourceMappingURL=config.js.map