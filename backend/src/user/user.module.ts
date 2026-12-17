import { Module } from '@nestjs/common';
import { UserService } from './user.service.js';
import { UserController } from './user.controller.js';
import { USER_REPOSITORY } from './domain/repository/user.repository.js';
import UserRepositoryPg from './infrastructure/data/drizzle-pg/user.repository.pg.js';
import UserCreateUsecase from './application/use-cases/user.create.usecase.js';
import Argon2Service from '../auth/application/services/argon2.service.js';

@Module({
  controllers: [UserController],
  providers: [
    UserService,
    UserCreateUsecase,
    Argon2Service,
    {
      provide: USER_REPOSITORY,
      useClass: UserRepositoryPg,
    },
  ],
})
export class UserModule {}
