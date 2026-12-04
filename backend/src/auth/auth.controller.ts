import { Controller, Body, Get, Post, UseGuards, HttpCode, Req, Request } from '@nestjs/common';
import { AuthService, JwtPayload } from './auth.service';
import { AuthGuard } from './guards/auth.guards';
import { SignInDto } from './dto/sign-in.dto';

@Controller('auth')
export class AuthController {
    constructor(private readonly authService : AuthService) {}

    @Post('login')
    @HttpCode(200)
    login(@Body() dto : SignInDto) {
        return this.authService.signIn(dto);
    }

    @UseGuards(AuthGuard)
    @Get('me')
    me(@Req() req : Request & {user : JwtPayload}) {
        return req.user
    }

}
