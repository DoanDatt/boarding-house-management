import {
  ConflictException,
  ForbiddenException,
  InternalServerErrorException,
  UnauthorizedException,
} from '@nestjs/common';

export const EmailAlreadyExistsException = new ConflictException(
  'Error.EmailAlreadyExists',
);
// error from server
export const RoleNotSeededException = new InternalServerErrorException(
  'Error.RoleNotSeeded',
);

export const InvalidCredentialsException = new UnauthorizedException(
  'Error.InvalidCredentials',
);
export const UserBlockedException = new ForbiddenException('Error.UserBlocked');
