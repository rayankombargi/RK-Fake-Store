import { Injectable, Inject, ConflictException, NotFoundException } from '@nestjs/common';
import bcrypt from 'bcryptjs';
import { eq } from 'drizzle-orm';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import {user} from '../database/schema'
import {DRIZZLE, type Database} from '../database/database.module'
 
const publicUsersColumns = {
    id: user.id,
    username: user.username,
    firstName: user.firstName,
    lastName: user.lastName,
    email: user.email,
}

@Injectable()
export class UsersService {
    constructor(@Inject(DRIZZLE) private readonly db: Database) {}

    getUsers() {
        return this.db.select(publicUsersColumns).from(user);
    }

    async getUserById(id : number) {
        const [found] = await this.db.select(publicUsersColumns).from(user).where(eq(user.id, id));
        if (!found) throw new NotFoundException('User not found');
        return found; 
    }

    async getUserByUsername(username: string) {
        const [found] = await this.db.select(publicUsersColumns).from(user).where(eq(user.username, username));
        if (!found) throw new NotFoundException('User not found');
        return found;      
    }

    async getCredentialsByUsername(username: string) {
        const [found] = await this.db
            .select({ ...publicUsersColumns, password: user.password })
            .from(user)
            .where(eq(user.username, username));
        return found;
    }

    async createUser(dto: CreateUserDto) {
        try {
            const password = await bcrypt.hash(dto.password,10);
            const id = await this.db.transaction(async (tx) => {
                const [result] = await tx.insert(user).values({
                    ...dto, password
            })
            return result.insertId;
            })
            return this.getUserById(id);
        } catch(e) {
            this.rethrowDuplicate(e);
        }
    }

    async updateUser(id : number, dto : UpdateUserDto) {
        await this.getUserById(id);
        const values = {...dto}
        if (dto.password) 
            values.password = await bcrypt.hash(dto.password, 10);
        if (Object.keys(values).length > 0) {
            try {
                await this.db.update(user).set(values).where(eq(user.id,id));
            } catch(e) {
                this.rethrowDuplicate(e);
            }
        }

        return this.getUserById(id)
    }

    async deleteUser(id : number) {
        await this.getUserById(id);
        await this.db.delete(user).where(eq(user.id, id));
    }

    private rethrowDuplicate(e: unknown): never {
        if ((e as { code?: string })?.code === 'ER_DUP_ENTRY' ||
        (e as { cause?: { code?: string } })?.cause?.code === 'ER_DUP_ENTRY') {
        throw new ConflictException('Username or email already in use');
        }
    throw e;
  }

}


