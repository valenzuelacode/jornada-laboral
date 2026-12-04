import { Inject, Injectable } from "@nestjs/common";
import type UserRepository from "../../domain/repository/user.repository.js";
import { USER_REPOSITORY } from "../../domain/repository/user.repository.js";
import Argon2Service from "../../../auth/application/services/argon2.service.js";
import { User } from "../../domain/entity/User.js";

@Injectable()
export default class UserRegistryUsecase
{
    constructor(
        @Inject(USER_REPOSITORY)
        private readonly userRepository:UserRepository,
        private readonly argon2Service:Argon2Service
    ){}

    async registry(user:User):Promise<User>
    {
        const hashedPassword = await this.argon2Service.hasPassword(user.password as string);
        user.password = hashedPassword;
        const userDb:User = await this.userRepository.setUser(user);
        
        return userDb
    }
}