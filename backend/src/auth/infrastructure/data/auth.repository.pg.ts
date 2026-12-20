import RefreshToken from "../../domain/entity/RefreshToken.js";
import Session from "../../domain/entity/Session.js";
import AuthRepository from "../../domain/repository/auth.repository.js";

export default class AuthRepositoryPg implements AuthRepository
{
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