import { IsEmail, IsString, MinLength } from "class-validator";

export class CreateUserDto {
  @IsString()
  @MinLength(1)
  user!: string;

  @IsEmail()
  email!: string;
}
