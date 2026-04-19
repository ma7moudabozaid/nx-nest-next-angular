import { IsEmail, IsNotEmpty, IsOptional, IsString, MinLength } from 'class-validator';

export class User {
  id!: string;
  email!: string;
  name?: string;
  role!: string;
  createdAt!: Date;
  updatedAt!: Date;
}

export class AuthResponse {
  accessToken!: string;
  user!: User;
}

export class LoginDto {
  @IsEmail()
  email!: string;

  @IsNotEmpty()
  @MinLength(6)
  password!: string;
}

export class RegisterDto {
  @IsEmail()
  email!: string;

  @IsNotEmpty()
  @MinLength(6)
  password!: string;

  @IsOptional()
  @IsString()
  name?: string;
}

export class Product {
  id!: string;
  name!: string;
  description?: string;
  price!: number;
  categoryId!: string;
  imageUrl?: string;
  createdAt!: Date;
  updatedAt!: Date;
}

export class Category {
  id!: string;
  name!: string;
  createdAt!: Date;
  updatedAt!: Date;
}
