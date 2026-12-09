import { Injectable } from "@nestjs/common";
import { User } from "@/user/domain/entity/User.js";
import UserRepository from "@/user/domain/repository/user.repository.js";
import {db} from "@/db/drizzle/pg/index.js";
import { user as userSchema } from "@/db/drizzle/pg/schema.js";
import { eq } from "drizzle-orm";
@Injectable()
export default class UserRepositoryPg implements UserRepository
{
    async getById(id:number):Promise<User>
    {
        const user = await db.select().from(userSchema).where(eq(userSchema.id,id));
        if (!user) throw new Error("Usuario no encontrado");
        return user as User;
    }

    async getByEmail(email:string):Promise<User>
    {
        throw new Error("metodo no implementado")
    }

    async setUser(user:User):Promise<User>
    {
        const newUser = await db.insert(userSchema).values(user).returning();
        if(!newUser) throw new Error("Error al crear usuario");
        return newUser as User;
    }
}