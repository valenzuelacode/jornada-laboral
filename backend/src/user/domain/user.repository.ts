import { User } from "./User.js";

export default interface UserRepository{
    getById(id:number):Promise<User>
    getByEmail(email:string):Promise<User>
    setUser(user:User):Promise<User>
}