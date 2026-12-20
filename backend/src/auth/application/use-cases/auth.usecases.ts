import { User } from "@/user/domain/entity/User.js";
import UserRepository from "@/user/domain/repository/user.repository.js";
import Session from "../../domain/entity/Session.js";
import AuthRepository from "../../domain/repository/auth.repository.js";
import Aron2Service from "../services/argon2.service.js";
import UserDTO from "@/user/domain/dto/user.dto.js";

export default class AuthUsecases
{
    constructor(
        private authRepository:AuthRepository,
        private userRepository:UserRepository,
        private aron2Service:Aron2Service
    ){}

    async login(email:string,password:string):Promise<UserDTO>
    {
        const user:User = await this.userRepository.getByEmail(email);
        if(!user) throw new Error("Usuario no encontrado")

        let comparePassword = this.aron2Service.comparePasswords(user.password as string,password as string)
        if(!comparePassword) throw new Error("Usuario y/o contraseña inválida")
    
        return user as UserDTO
    }

    async createSession(session:Session):Promise<Session>
    {

        const newSession:Session = await this.authRepository.setSession(session);

        return newSession
        
    }
    async generateAccessToken(user:UserDTO):Promise<string>
    {
        throw new Error("Method not implemented.");
    }

    async generateRefreshToken():Promise<string>
    {
        throw new Error("Method not implemented.");
    }
    
}