var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from './user.entity.js';
let UsersRepository = class UsersRepository {
    userRepo;
    rows = new Map();
    constructor(userRepo) {
        this.userRepo = userRepo;
    }
    async create(email, { passwordHash, isActive = false, } = {}) {
        const newUser = this.userRepo.create({
            email,
            password: passwordHash,
            isActive,
        });
        return await this.userRepo.save(newUser);
    }
    async findByEmail(email) {
        console.log('ddd', this.userRepo);
        const row = await this.userRepo.findOneBy({ email });
        return row || null;
    }
    async updatePasswordHash(id, passwordHash) {
        const row = this.rows.get(id);
        if (row) {
            row.passwordHash = passwordHash;
        }
    }
    async updateEmail(id, email) {
        const row = this.rows.get(id);
        if (!row) {
            return null;
        }
        row.email = normalize(email);
        row.isActive = false;
        return row;
    }
    async findCredentials(email) {
        const row = this.findByEmail(email);
        return row || null;
    }
};
UsersRepository = __decorate([
    Injectable(),
    __param(0, InjectRepository(User)),
    __metadata("design:paramtypes", [Repository])
], UsersRepository);
export { UsersRepository };
const normalize = (email) => email.trim().normalize('NFC').toLowerCase();
//# sourceMappingURL=users.repository.js.map