import { Controller, Body, Param, Get, Put, Post, Delete, ParseIntPipe, HttpCode } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { UsersService } from './users.service';

@Controller('users')
export class UsersController {
    constructor(private readonly usersService : UsersService) {}

    @Post()
    createUser(@Body() dto: CreateUserDto) {
        return this.usersService.createUser(dto);
    } 

    @Get()
    getUsers() {
        return this.usersService.getUsers();
    }

    @Get(':id')
    getUserById(@Param('id',ParseIntPipe) id : number) {
        return this.usersService.getUserById(id);
    }

    @Get('username/:username')
    getUserByUsername(@Param("username") username : string) {
        return this.usersService.getUserByUsername(username);
    }


    @Put(':id')
    updateUser(@Param('id', ParseIntPipe) id : number, @Body() dto: UpdateUserDto) {
        return this.usersService.updateUser(id, dto);
    }

    @Delete(':id')
    @HttpCode(204)
    async deleteUser(@Param('id',ParseIntPipe) id : number) {
        return await this.usersService.deleteUser(id);
    }
}
