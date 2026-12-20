import RefreshToken from "../../domain/entity/RefreshToken.js";
import Session from "../../domain/entity/Session.js";
import AuthRepository from "../../domain/repository/auth.repository.js";
import { InjectDrizzle } from '@nestjs/drizzle';
import {eq} from 'drizzle-orm';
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
      const res = await this.db.select().from(Sessionschema).where(eq(Sessionschema.id, id));
      if(res.length === 0) throw new Error(`Sesisón con ${id} no encontrada`);
      const session:Session = {
         id: res[0].id,
         user: res[0].user,
         userAgent: res[0].userAgent,
         ipAddress: res[0].ipAddress,
         lastUsedAt: res[0].lastUsedAt,
         expiresAt: res[0].expiresAt,
         revokedAt: res[0].revokedAt
      }
      return session;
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