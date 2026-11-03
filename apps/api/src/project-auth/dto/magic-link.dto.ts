import { IsEmail } from 'class-validator';
import type { MagicLinkInput } from '@atlasbase/types';

export class MagicLinkDto implements MagicLinkInput {
  @IsEmail()
  email!: string;
}
