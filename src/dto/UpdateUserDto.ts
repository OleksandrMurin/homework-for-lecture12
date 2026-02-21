import { IsEmail, IsOptional, IsString, MinLength } from "class-validator";

export class UpdateUserDto {
  @IsOptional()
  @IsString()
  @MinLength(1)
  user?: string;

  @IsOptional()
  @IsEmail()
  email?: string;
}
