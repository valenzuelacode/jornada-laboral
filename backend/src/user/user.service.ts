import { Injectable } from '@nestjs/common';
import UserCreateUsecase from './application/use-cases/user.create.usecase.js';
import UserNewDTO from './domain/dto/user.new.dto.js';
import UserDTO from './domain/dto/user.dto.js';

@Injectable()
export class UserService {

    constructor(
        private readonly UserCreateUsecase:UserCreateUsecase  
    ){}

    async createUser(User:UserNewDTO):Promise<UserDTO>
    {
        const newUser:UserDTO = await this.UserCreateUsecase.createUser(User);
        return newUser as UserDTO;
    }

}
