import { Injectable } from "@nestjs/common";
import { User } from "@/user/domain/entity/User.js";
import UserRepository from "@/user/domain/repository/user.repository.js";
import {db} from "@/db/drizzle/pg/index.js";
import { user as userSchema } from "@/db/drizzle/pg/schema.js";
import { eq } from "drizzle-orm";
import UserDTO from "@/user/domain/dto/user.dto.js";

@Injectable()
export default class UserRepositoryPg implements UserRepository
{
    async getById(id:number):Promise<UserDTO>
    {
        const data = await db.select().from(userSchema).where(eq(userSchema.id,id));
        
        if (!data) throw new Error("Usuario no encontrado");
        const user:UserDTO = {        
            id:data[0].id,
            name:data[0].name,
            email:data[0].email,
            weeklyHours:data[0].weeklyHours,
            maxExtraHours:data[0].maxExtraHours,
            isActive:data[0].isActive,
            createdAt:data[0].createdAt,
            updatedAt:data[0].updatedAt,
            deletedAt:data[0].deletedAt,
            changePassword:data[0].changePassword,
        }
        return user as UserDTO;
    }

    async getByEmail(email:string):Promise<User>
    {
        const user = await db.select().from(userSchema).where(eq(userSchema.email,email));
        if (!user) throw new Error("Usuario no encontrado");
        return user as User;
    }

    async setUser(user:User):Promise<UserDTO>
    {
        const newUser = await db.insert(userSchema).values(user).returning();
        if(!newUser) throw new Error("Error al crear usuario");
        return newUser as UserDTO;
    }
}