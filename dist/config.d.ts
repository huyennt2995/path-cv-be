import z from 'zod';
export declare const envSchema: z.ZodObject<{
    GOOGLE_CLIENT_IDS: z.ZodPipe<z.ZodPipe<z.ZodString, z.ZodTransform<string[], string>>, z.ZodArray<z.ZodString>>;
    GOOGLE_JWKS_URL: z.ZodDefault<z.ZodURL>;
}, z.z.core.$strip>;
