import RefreshToken from "../../domain/entity/RefreshToken.js";
import Session from "../../domain/entity/Session.js";
import AuthRepository from "../../domain/repository/auth.repository.js";
import { InjectDrizzle } from '@nestjs/drizzle';
import {eq} from 'drizzle-orm';
import type { NodePgDatabase } from 'drizzle-orm/node-postgres';
import {session as Sessionschema, refreshToken as RefreshTokenschema, session} from "@/db/drizzle/pg/schema.js";
import {
   SessionNotFoundError, 
   SessionCreationError, 
   SessionUpdateError,
   AccessTokenCreationError,
   AccessTokenVerificationError,
   RefreshTokenNotFoundError,
   RefreshTokenCreationError
} from '@/auth/domain/errors/auth.errors.js'
import { User } from "@/user/domain/entity/User.js";

export default class AuthRepositoryPg implements AuthRepository
{
   constructor(
      @InjectDrizzle()
      private readonly db:NodePgDatabase
   ){}
   async getSessionById(id:number):Promise<Session>
   {
      const res = await this.db.select().from(Sessionschema).where(eq(Sessionschema.id, id));
      if(res.length === 0) throw new SessionNotFoundError(`Sesisón con ${id} no encontrada`);
      const sessiondb:Session = {
         id: res[0].id,
         user:{id:res[0].userId} as User,
         userAgent: res[0].userAgent as string,
         ipAddress: res[0].ipAddress as string,
         lastUsedAt: res[0].lastUsedAt as Date,
         expiresAt: res[0].expiresAt as Date,
         revokedAt: res[0].revokedAt as Date | null
      }
      return  sessiondb;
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
      return session;
   }

   async setRefresToken(refresToken:RefreshToken):Promise<RefreshToken>
   {
      const res = await this.db.insert(RefreshTokenschema).values({
         sessionId: refresToken.session.id,
         tokenHash: refresToken.tokenHash,
         expiresAt: refresToken.expiresAt,
         revokedAt: refresToken.revokedAt,
         replaceByTokenId: refresToken.replaceByTokenId?.id
      }).returning({id: RefreshTokenschema.id});
      if(!res[0].id) throw new RefreshTokenCreationError("Error al crear el refresh token");
      refresToken.id = res[0].id;
      return refresToken;
   }

   async getRefresTokenById(id:number):Promise<RefreshToken>
   {
      const res = await this.db.select()
      .from(RefreshTokenschema)
      .where(eq(RefreshTokenschema.id, id));
      if(res.length === 0) throw new RefreshTokenNotFoundError(`Refresh token con ${id} no encontrado`);
      const refresToken:RefreshToken = {
         id: res[0].id,
         session: {id: res[0].sessionId} as Session,
         tokenHash: res[0].tokenHash,
         expiresAt: res[0].expiresAt,
         revokedAt: res[0].revokedAt,
         replaceByTokenId: res[0].replaceByTokenId ? {id: res[0].replaceByTokenId} as RefreshToken : null
      }
      return refresToken;
   }
       
}