import { z } from 'zod';
export const signUpSchema = z.object({
    email: z.email(),
    password: z.string(),
});
export const signInSchema = z.object({
    email: z.email(),
    password: z.string(),
});
//# sourceMappingURL=auth.schemas.js.map