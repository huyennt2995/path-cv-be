import type { ConfigService } from '@nestjs/config';
import type { AuthenticationModuleOptions } from '@nestjs/authentication';

export const authenticationOptions = (
  config: ConfigService,
): AuthenticationModuleOptions => ({
  session: {
    absoluteTtl: '14d', // signed out after 14 days, however active
    idleTtl: '3d', // or after 3 days without a request
  },
  // At least 32 bytes, or the app refuses to start.
  accessToken: {
    key: config.getOrThrow<string>('JWT_ACCESS_SECRET'),
    ttl: '7d',
  },
  // Refresh tokens are kept in memory: a restart invalidates them, and with
  // NODE_ENV=production the app will not start until a store is registered.
  refreshToken: { ttl: '7d', absoluteTtl: '30d' },
});
