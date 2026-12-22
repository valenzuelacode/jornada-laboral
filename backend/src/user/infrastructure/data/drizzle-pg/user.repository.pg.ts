import { Injectable } from "@nestjs/common";
import { User } from "@/user/domain/entity/User.js";
import UserRepository from "@/user/domain/repository/user.repository.js";
import { user as userSchema } from "@/db/drizzle/pg/schema.js";
import { eq } from 'drizzle-orm';
import UserDTO from "@/user/domain/dto/user.dto.js";
import UserNewDTO from "@/user/domain/dto/user.new.dto.js";
import { CreateUserDbError } from "@/user/domain/errors/user.errors.js";
import { InjectDrizzle } from '@nestjs/drizzle';
import type { NodePgDatabase } from 'drizzle-orm/node-postgres';

@Injectable()
export default class UserRepositoryPg implements UserRepository {

    constructor(
        @InjectDrizzle()
        private readonly db: NodePgDatabase,
    ) { }
    async getById(id: number): Promise<UserDTO> {
        const data = await this.db.select().from(userSchema).where(eq(userSchema.id, id));

        if (!data) throw new Error("Usuario no encontrado");
        const user: UserDTO = this.getUserDTO(data);
        return user;
    }

    async getByEmail(email: string): Promise<User> {
        const data = await this.db.select().from(userSchema).where(eq(userSchema.email, email));
        if (!data) throw new Error("Usuario no encontrado");
        const user: User = {
            id: data[ 0 ].id,
            firstName: data[ 0 ].firstName,
            lastName: data[ 0 ].lastName,
            phoneNumber: data[ 0 ].phoneNumber,
            address: data[ 0 ].address,
            email: data[ 0 ].email,
            password: data[ 0 ].password,
            weeklyHours: Number(data[ 0 ].weeklyHours),
            maxExtraHours: Number(data[ 0 ].maxExtraHours),
            isActive: data[ 0 ].isActive,
            changePassword: data[ 0 ].changePassword,
        }
        return user;
    }

    async setUser(user: UserNewDTO): Promise<UserDTO> {
        const result = await this.db.insert(userSchema).values({
            firstName: user.firstName,
            lastName: user.lastName,
            phoneNumber: user.phoneNumber,
            address: user.address,
            email: user.email,
            password: user.password,
            weeklyHours: user.weeklyHours,
            maxExtraHours: user.maxExtraHours,
            isActive: user.isActive,
            changePassword: user.changePassword,
        }).returning({ insertedId: userSchema.id })

        if (!result[ 0 ].insertedId) throw new CreateUserDbError(`No se pudo crear el usuario en la base de datos. message: ${result}`)

        const userDb: UserDTO = {
            id: result[ 0 ].insertedId,
            firstName: user.firstName,
            lastName: user.lastName,
            phoneNumber: user.phoneNumber,
            address: user.address,
            email: user.email,
            weeklyHours: user.weeklyHours,
            maxExtraHours: user.maxExtraHours,
            isActive: user.isActive,
            changePassword: user.changePassword
        }

        return userDb;
    }



    private getUserDTO(data: any): UserDTO {
        const user: UserDTO = {
            id: data[ 0 ].id,
            firstName: data[ 0 ].firstName,
            lastName: data[ 0 ].lastName,
            phoneNumber: data[ 0 ].phoneNumber,
            address: data[ 0 ].address,
            email: data[ 0 ].email,
            weeklyHours: Number(data[ 0 ].weeklyHours),
            maxExtraHours: Number(data[ 0 ].maxExtraHours),
            isActive: data[ 0 ].isActive,
            changePassword: data[ 0 ].changePassword,
        }
        return user;
    }

}