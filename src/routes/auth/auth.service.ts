import { Injectable } from '@nestjs/common';
import { AuthRepository } from './auth.repo';
import { HashingService } from '../../shared/services/hashing.service';
import { RegisterBodyType } from './auth.model';
import { RoleName } from '../../shared/constants/role.constant';
import {
  EmailAlreadyExistsException,
  RoleNotSeededException,
} from './auth.error';
import { isUniqueConstraintPrismaError } from '../../shared/helpers';

@Injectable()
export class AuthService {
  constructor(
    private readonly authRepository: AuthRepository,
    private readonly hashingService: HashingService,
  ) {}

  async register(body: RegisterBodyType) {
    // Nguoi tu dang  ky luon la chu tro (tenant do chu tro tao khi lam hop dong)
    const ownerRole = await this.authRepository.findRoleByName(RoleName.Owner);
    if (!ownerRole) throw RoleNotSeededException;

    const hashedPassword = await this.hashingService.hash(body.password);

    try {
      return await this.authRepository.createUser({
        email: body.email,
        name: body.name,
        phoneNumber: body.phoneNumber,
        password: hashedPassword,
        roleId: ownerRole.id,
      });
    } catch (error) {
      if (isUniqueConstraintPrismaError(error))
        throw EmailAlreadyExistsException;
      throw error;
    }
  }
}
