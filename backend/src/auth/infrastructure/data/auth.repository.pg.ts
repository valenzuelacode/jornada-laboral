import RefreshToken from "../../domain/entity/RefreshToken.js";
import Session from "../../domain/entity/Session.js";
import AuthRepository from "../../domain/repository/auth.repository.js";
import { InjectDrizzle } from '@nestjs/drizzle';
import type { NodePgDatabase } from 'drizzle-orm/node-postgres';

export default class AuthRepositoryPg implements AuthRepository
{
   constructor(
      private readonly db:NodePgDatabase
   ){}
   async getSessionById(id:number):Promise<Session>
   {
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