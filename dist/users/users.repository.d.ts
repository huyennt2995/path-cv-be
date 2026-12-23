import { Repository } from 'typeorm';
import { User } from './user.entity.js';
export declare class UsersRepository {
    private readonly userRepo;
    private readonly rows;
    constructor(userRepo: Repository<User>);
    create(email: string, { passwordHash, isActive, }?: {
        passwordHash?: string;
        isActive?: boolean;
    }): Promise<User>;
    findByEmail(email: string): Promise<User | null>;
    updatePasswordHash(id: string, passwordHash: string): Promise<void>;
    updateEmail(id: string, email: string): Promise<User | null>;
    findCredentials(email: string): Promise<User | null>;
}
