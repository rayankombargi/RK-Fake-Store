import { Injectable, BadRequestException, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import bcrypt from 'bcryptjs';
import { UsersService } from '../users/users.service';
import { SignInDto } from './dto/sign-in.dto';

export interface JwtPayload {
  sub: number;
  username: string;
}

@Injectable()
export class AuthService {
    constructor(
        private readonly usersService: UsersService,
        private readonly jwtService: JwtService,
    ) {}

    async validate(
        username: string,
        password: string,
    ) {
        if (!username) {
        throw new BadRequestException('Provide an email or a username');
        }
        const user = username ? await this.usersService.getCredentialsByUsername(username) : undefined;

        const hash = user?.password ?? '$2b$10$invalidinvalidinvalidinvalidinvalidinvalidinvalidinvali';
        const ok = await bcrypt.compare(password, hash);
        if (!user || !ok) throw new UnauthorizedException('Invalid credentials');
        const { password: _password, ...safe } = user;
        return safe;
    }

    async authenticate(token: string): Promise<JwtPayload> {
        try {
            const { sub } = await this.jwtService.verifyAsync<JwtPayload>(token);
            const user = await this.usersService.getUserById(sub);
            return {
                sub: user.id,
                username: user.username,
            };
        } catch {
            throw new UnauthorizedException('Invalid or expired token');
        }
    }

    async signIn(dto : SignInDto) {
        const user = await this.validate(dto.username, dto.password);
        const payload: JwtPayload = {
        sub: user.id,
        username: user.username,
        };
        return {
            access_token: await this.jwtService.signAsync(payload),
            user,
        };
    }
}
