import { Controller, Body, Param, Get, Put, Post, Delete, ParseIntPipe } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { UsersService } from './users.service';

@Controller('users')
export class UsersController {
    constructor(private readonly usersService : UsersService) {}

    @Get()
    getUsers() {
        return this.usersService.getUsers();
    }

    @Get(':id')
    getUserById(@Param('id',ParseIntPipe) id : number) {
        return this.usersService.getUserById(id);
    }

    @Get()
    getUserByUsername(username : string) {
        return this.usersService.getUserByUsername(username);
    }

    @Get()
    getUserByMail(mail : string) {
        return this.usersService.getUserByMail(mail);
    }

    @Post()
    createUser(@Body() dto: CreateUserDto) {
        return this.usersService.createUser(dto);
    } 
    @Put(':id')
    updateUser(@Body() @Param('id', ParseIntPipe) id : number, dto: UpdateUserDto) {
        return this.usersService.updateUser(id, dto);
    }

    @Delete(':id')
    deleteUser(@Param('id',ParseIntPipe) id : number) {
        return this.usersService.deleteUser(id);
    }
}
