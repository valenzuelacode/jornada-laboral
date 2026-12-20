import UserDTO from "../dto/user.dto.js";
import UserNewDTO from "../dto/user.new.dto.js";
import { User } from "../entity/User.js";

export const USER_REPOSITORY = Symbol("USER_REPOSITORY");

export default interface UserRepository{
    getById(id:number):Promise<UserDTO>
    getByEmail(email:string):Promise<User>
    setUser(user:UserNewDTO):Promise<UserDTO>
}