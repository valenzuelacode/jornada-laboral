import { User } from "../entity/User.js";

export const USER_REPOSITORY = Symbol("USER_REPOSITORY");

export default interface UserRepository{
    getById(id:number):Promise<User>
    getByEmail(email:string):Promise<User>
    setUser(user:User):Promise<User>
}