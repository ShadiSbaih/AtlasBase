import { IsEnum } from 'class-validator';
import { ORG_ROLES } from '@atlasbase/constants';
import type { OrgRole } from '@atlasbase/types';

export class UpdateRoleDto {
  @IsEnum(ORG_ROLES)
  role!: OrgRole;
}
