import { IsEmail, IsString } from 'class-validator';
import type { SignInInput } from '@atlasbase/types';

export class SignInDto implements SignInInput {
  @IsEmail()
  email!: string;

  @IsString()
  password!: string;
}
