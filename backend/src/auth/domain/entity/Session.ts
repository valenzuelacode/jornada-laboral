import { User } from "../../../user/domain/entity/User.js"

export default class Session{
    id:number
    user:User
    userAgent:string
    ipAddress:string
    lastUsedAt:Date
    expiresAt:Date
    revokedAt:Date | null = null
}