import Session from "./Session.js"

export default class RefreshToken
{
    id?:number
    session?: Session
    tokenHash?:string
    expiresAt?:Date
    revokedAt?:Date
    replaceByTokenId?:RefreshToken
}