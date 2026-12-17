import { Inject, Injectable } from "@nestjs/common";
import type UserRepository from "../../domain/repository/user.repository.js";
import { USER_REPOSITORY } from "../../domain/repository/user.repository.js";
import AuthUsecases from "../../../auth/application/use-cases/auth.usecases.js";
import { User } from "../../domain/entity/User.js";
import UserDTO from "@/user/domain/dto/user.dto.js";

@Injectable()
export default class UserLoginUsecase{
    constructor(
        @Inject(USER_REPOSITORY)
        private readonly userRepository:UserRepository,
        private readonly authUseCases:AuthUsecases
    ){}

    async login(email:string,password:string):Promise<UserDTO>
    {
        const user:UserDTO = await this.authUseCases.login(email,password);
        return user;
    }

}