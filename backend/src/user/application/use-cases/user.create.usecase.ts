import { Inject, Injectable } from "@nestjs/common";
import type UserRepository from "@/user/domain/repository/user.repository.js";
import { USER_REPOSITORY } from "@/user/domain/repository/user.repository.js";
import Argon2Service from "@/auth/application/services/argon2.service.js";
import { User } from "@/user/domain/entity/User.js";
import UserNewDTO from "@/user/domain/dto/user.new.dto.js";
import UserDTO from "@/user/domain/dto/user.dto.js";
@Injectable()
export default class UserCreateUsecase
{
    constructor(
        @Inject(USER_REPOSITORY)
        private readonly userRepository:UserRepository,
        private readonly argon2Service:Argon2Service
    ){}

    async createUser(user:UserNewDTO):Promise<UserDTO>
    {
        const hashedPassword = await this.argon2Service.hasPassword(user.password as string);
        user.password = hashedPassword;
        const userDb:User = await this.userRepository.setUser(user);
        return userDb as UserDTO;
    }
}