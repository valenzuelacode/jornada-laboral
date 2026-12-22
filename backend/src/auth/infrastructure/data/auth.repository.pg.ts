import RefreshToken from "../../domain/entity/RefreshToken.js";
import Session from "../../domain/entity/Session.js";
import AuthRepository from "../../domain/repository/auth.repository.js";
import { InjectDrizzle } from '@nestjs/drizzle';
import {eq} from 'drizzle-orm';
import type { NodePgDatabase } from 'drizzle-orm/node-postgres';
import {session as Sessionschema, refreshToken as RefreshTokenschema} from "@/db/drizzle/pg/schema.js";
import {
   SessionNotFoundError, 
   SessionCreationError, 
   SessionUpdateError,
   AccessTokenCreationError,
   AccessTokenVerificationError,
   RefreshTokenNotFoundError,
   RefreshTokenCreationError
} from '@/auth/domain/errors/auth.errors.js'
export default class AuthRepositoryPg implements AuthRepository
{
   constructor(
      @InjectDrizzle()
      private readonly db:NodePgDatabase
   ){}
   async getSessionById(id:number):Promise<Session>
   {
      const res = await this.db.select().from(Sessionschema).where(eq(Sessionschema.id, id));
      /*if(res.length === 0) throw new Error(`Sesisón con ${id} no encontrada`);
      const session:Session = {
         id: res[0].id,
         userAgent: res[0].userAgent,
         ipAddress: res[0].ipAddress,
         lastUsedAt: res[0].lastUsedAt,
         expiresAt: res[0].expiresAt,
         revokedAt: res[0].revokedAt
      }
      return session*/
      throw new Error("Method not implemented.");
   }

   async setSession(session:Session):Promise<Session>
   {
      const res = await this.db.insert(Sessionschema).values({
         userId: session.user.id,
         userAgent: session.userAgent,
         ipAddress: session.ipAddress,
         lastUsedAt: session.lastUsedAt,
         expiresAt: session.expiresAt,
         revokedAt: session.revokedAt
      }).returning({id: Sessionschema.id});
      if(!res[0].id) throw new SessionCreationError("Error al crear la sesión");
      session.id = res[0].id;
      // throw new Error("Method not implemented.");
      return session;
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