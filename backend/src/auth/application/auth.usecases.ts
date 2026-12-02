import { User } from "../../user/domain/User.js";
import UserRepository from "../../user/domain/user.repository.js";
import AuthRepository from "../domain/auth.repository.js";
import Aron2Service from "./services/argon2.service.js";

export default class AuthUsecases
{
    constructor(
        private authRepository:AuthRepository,
        private userRepository:UserRepository,
        private aron2Service:Aron2Service
    ){}

    async login(email:string,password:string):Promise<User>
    {
        const user:User = await this.userRepository.getByEmail(email);
        if(!user) throw new Error("Usuario no encontrado")

        let comparePassword = this.aron2Service.comparePasswords(user.password as string,password as string)
        if(!comparePassword) throw new Error("Usuario y/o contraseña inválida")
    
        return user
    }
    
}