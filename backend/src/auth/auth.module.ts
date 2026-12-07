import { Module } from '@nestjs/common';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { AuthGuard } from './guards/auth.guards';
import {JwtModule} from '@nestjs/jwt'
import { UsersModule } from '../users/users.module';
import { ConfigService } from '@nestjs/config';
import { forwardRef } from '@nestjs/common';

@Module({
    imports: [    
        forwardRef(() => UsersModule),
        JwtModule.registerAsync({
            inject: [ConfigService],
            useFactory: (config: ConfigService) => ({
              secret: config.getOrThrow<string>('SECRETKEY'),
              signInOptions: {
                expiresIn: config.getOrThrow<string>('EXPIRESIN', '1h') as never,
              },
            }),
        })
    ],  
    controllers: [AuthController],  
    providers: [AuthService, AuthGuard],  
    exports: [JwtModule, AuthGuard],
})
export class AuthModule {}
