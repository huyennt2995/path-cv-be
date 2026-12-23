import { randomUUID } from 'node:crypto';
import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from './user.entity.js';

interface UserRow extends User {
  passwordHash: string | null;
}

/**
 * In-memory stand-in for your data layer (Prisma, Drizzle, TypeORM, ...).
 * Only `User` objects leave this class: password hashes stay inside.
 */
@Injectable()
export class UsersRepository {
  private readonly rows = new Map<string, UserRow>();

  constructor(
    @InjectRepository(User)
    private readonly userRepo: Repository<User>,
  ) {}

  async create(
    email: string,
    {
      passwordHash,
      isActive = false,
    }: { passwordHash?: string; isActive?: boolean } = {},
  ): Promise<User> {
    const newUser = this.userRepo.create({
      email,
      password: passwordHash,
      isActive,
    });

    return await this.userRepo.save(newUser);
  }

  async findByEmail(email: string): Promise<User | null> {
    console.log('ddd', this.userRepo);

    const row = await this.userRepo.findOneBy({ email });
    return row || null;
  }

  async updatePasswordHash(id: string, passwordHash: string): Promise<void> {
    const row = this.rows.get(id);
    if (row) {
      row.passwordHash = passwordHash;
    }
  }

  async updateEmail(id: string, email: string): Promise<User | null> {
    const row = this.rows.get(id);
    if (!row) {
      return null;
    }
    row.email = normalize(email);
    row.isActive = false; // nobody has proven the new address yet
    return row;
  }

  async findCredentials(email: string): Promise<User | null> {
    const row = this.findByEmail(email);
    return row || null;
  }
}

// As the package passes addresses to handlers: an accent typed as two code points matches the stored one.
const normalize = (email: string) =>
  email.trim().normalize('NFC').toLowerCase();
