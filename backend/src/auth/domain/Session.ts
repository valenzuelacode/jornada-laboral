import { User } from "../../user/domain/User.js"

export default class Session{
    id?:number
    user?:User
    userAgent?:string
    ipAddress?:string
    lastUsedAt?:Date
    expiresAt?:Date
    revokedAt?:Date
}