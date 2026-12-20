import RefreshToken from "../../domain/entity/RefreshToken.js";
import Session from "../../domain/entity/Session.js";
import AuthRepository from "../../domain/repository/auth.repository.js";
import { InjectDrizzle } from '@nestjs/drizzle';
import type { NodePgDatabase } from 'drizzle-orm/node-postgres';
import {session as Sessionschema, refreshToken as RefreshTokenschema} from "@/db/drizzle/pg/schema.js";

export default class AuthRepositoryPg implements AuthRepository
{
   constructor(
      @InjectDrizzle()
      private readonly db:NodePgDatabase
   ){}
   async getSessionById(id:number):Promise<Session>
   {
      const res = await this.db.select().from('session').where('id', '=', id);
      throw new Error("Method not implemented.");
   }

   async setSession(session:Session):Promise<Session>
   {
      throw new Error("Method not implemented.");
   }

   async setRefresToken(refresToken:RefreshToken):Promise<RefreshToken>
   {
      throw new Error("Method not implemented.");
   }

   async getRefresTokenById(id:number):Promise<RefreshToken>
   {
      throw new Error("Method not implemented.");
   }
       
}