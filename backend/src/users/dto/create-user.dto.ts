import { IsEmail, IsNotEmpty, IsString, Length, Matches, MaxLength, MinLength } from 'class-validator';

export class CreateUserDto {
    @IsString() @IsNotEmpty() @MaxLength(255)
    firstName: string;

    @IsString() @IsNotEmpty() @MaxLength(255)
    lastName: string;

    // the column is varchar(20)
    @IsString() @Length(3, 20)
    @Matches(/^[a-zA-Z0-9_]+$/, { message: 'username can only contain letters, numbers and underscores' })
    username: string;

    @IsEmail() @MaxLength(255)
    email: string;

    // the plain password is only ever in this DTO; the service stores a hash.
    // 72 is bcrypt's limit: longer passwords would be silently cut off.
    @IsString() @MinLength(5) @MaxLength(72)
    password: string;
}
