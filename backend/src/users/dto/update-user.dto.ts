import { PartialType } from '@nestjs/mapped-types';
import { CreateUserDto } from './create-user.dto';

// Every field of CreateUserDto becomes optional, and keeps its validation rules
export class UpdateUserDto extends PartialType(CreateUserDto) {}
