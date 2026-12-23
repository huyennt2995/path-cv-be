import { Repository } from 'typeorm';
import { User } from './user.entity.js';
export declare class UsersService {
    private usersRepository;
    constructor(usersRepository: Repository<User>);
    findAll(): Promise<User[]>;
    findOne(id: string): Promise<User | null>;
    remove(id: string): Promise<void>;
}
