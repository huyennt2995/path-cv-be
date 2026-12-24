import { randomBytes } from 'node:crypto';
import type { INestApplication } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import {
  AuthenticationModule,
  PasswordHasher,
  TokenService,
} from '@nestjs/authentication';
import { JwtService } from '@nestjs/jwt';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import type { App } from 'supertest/types.js';
import { UsersRepository } from '../users/users.repository.js';
import { AuthController } from './auth.controller.js';
import { authenticationOptions } from './auth.options.js';
import { CredentialsService } from './credentials.service.js';

const secret = randomBytes(32).toString('base64');
const password = 'correct horse battery staple';
const user = {
  id: 'user-1',
  email: 'ada@example.com',
  isActive: false,
  password: '',
};

describe('POST /auth/sign-in', () => {
  let app: INestApplication<App>;

  beforeAll(async () => {
    vi.stubEnv('JWT_ACCESS_SECRET', secret);
    // Cheap hashing: the default cost is ~0.3 s per hash.
    const hasher = new PasswordHasher({ logN: 10 });
    user.password = await hasher.hash(password);

    const moduleRef = await Test.createTestingModule({
      imports: [
        ConfigModule.forRoot({ isGlobal: true, ignoreEnvFile: true }),
        AuthenticationModule.forRootAsync({
          inject: [ConfigService],
          useFactory: authenticationOptions,
        }),
      ],
      controllers: [AuthController],
      providers: [
        CredentialsService,
        {
          provide: UsersRepository,
          useValue: {
            findByEmail: async (email: string) =>
              email === user.email ? user : null,
          },
        },
      ],
    })
      .overrideProvider(PasswordHasher)
      .useValue(hasher)
      .compile();

    app = moduleRef.createNestApplication();
    await app.init();
  });

  afterAll(async () => {
    await app.close();
    vi.unstubAllEnvs();
  });

  const signIn = (body: object) =>
    request(app.getHttpServer()).post('/auth/sign-in').send(body);

  it('returns an access token and a refresh token', async () => {
    const { body } = await signIn({ email: user.email, password }).expect(200);

    expect(body).toEqual({
      accessToken: expect.any(String),
      refreshToken: expect.any(String),
      expiresIn: 90000000,
    });
    const claims = new JwtService().verify(body.accessToken, { secret });
    expect(claims.sub).toBe(user.id);
    // The refresh token is one the server accepts.
    await expect(
      app.get(TokenService).refresh(body.refreshToken),
    ).resolves.toMatchObject({
      accessToken: expect.any(String),
      refreshToken: expect.any(String),
    });
  });

  it.each([
    ['a wrong password', { email: user.email, password: 'nope' }],
    ['an unknown email', { email: 'nobody@example.com', password }],
  ])('rejects %s', async (_case, credentials) => {
    const { body } = await signIn(credentials).expect(401);

    expect(body.message).toBe('Invalid email or password');
    expect(body).not.toHaveProperty('accessToken');
    expect(body).not.toHaveProperty('refreshToken');
  });

  it.each([
    ['no email', { password }],
    ['no password', { email: user.email }],
    ['a password that is not a string', { email: user.email, password: 42 }],
  ])('refuses a body with %s', async (_case, credentials) => {
    await signIn(credentials).expect(400);
  });
});
