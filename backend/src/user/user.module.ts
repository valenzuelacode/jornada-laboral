import { Module } from '@nestjs/common';
import { UserService } from './user.service.js';
import { UserController } from './user.controller.js';
import { USER_REPOSITORY } from './domain/repository/user.repository.js';
import UserRepositoryPg from './infrastructure/data/drizzle-pg/user.repository.pg.js';

@Module({
  controllers: [UserController],
  providers: [UserService,
    {
      provide:USER_REPOSITORY,
      useClass:UserRepositoryPg
    }
  ],
})
export class UserModule {}
