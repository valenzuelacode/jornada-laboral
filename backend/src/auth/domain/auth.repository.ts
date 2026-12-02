import RefreshToken from "./RefreshToken.js";
import Session from "./Session.js";

export default interface AuthRepository
{
    getSessionById(id:number):Promise<Session>
    setSession(session:Session):Promise<Session>
    setRefresToken(refresToken:RefreshToken):Promise<RefreshToken>
    getRefresTokenById(id:number):Promise<RefreshToken>
    
}