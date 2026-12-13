import {
  ConflictException,
  InternalServerErrorException,
} from '@nestjs/common';

export const EmailAlreadyExistsException = new ConflictException(
  'Error.EmailAlreadyExists',
);
// error from server
export const RoleNotSeededException = new InternalServerErrorException(
  'Error.RoleNotSeeded',
);
