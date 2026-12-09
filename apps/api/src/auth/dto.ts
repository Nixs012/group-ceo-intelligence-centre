import { IsEmail, IsString, MaxLength, MinLength } from 'class-validator';

export class LoginDto {
  @IsEmail()
  @MaxLength(254)
  email: string;

  @IsString()
  @MinLength(12)
  @MaxLength(1024)
  password: string;
}

export class ChangePasswordDto {
  @IsString()
  @MinLength(12)
  @MaxLength(1024)
  currentPassword: string;

  @IsString()
  @MinLength(12)
  @MaxLength(1024)
  newPassword: string;
}
