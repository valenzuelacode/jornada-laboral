import { Injectable } from "@nestjs/common";
import { User } from "../../../domain/entity/User.js";
import UserRepository from "../../../domain/repository/user.repository.js";


@Injectable()
export default class UserRepositoryPg implements UserRepository
{
    async getById(id:number):Promise<User>
    {
        throw new Error("metodo no implementado")
    }

    async getByEmail(email:string):Promise<User>
    {
        throw new Error("metodo no implementado")
    }

    async setUser(user:User):Promise<User>
    {
        throw new Error("metodo no implementado")
    }
}