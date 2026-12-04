import * as argon2 from "argon2"

export default class Argon2Service{
    
    hasPassword = async (password:string)=>{
        const hash = await argon2.hash(password)
        return hash
    }
    
    comparePasswords = async (hashedPassword:string,stringPassword:string)=>{
        return await argon2.verify(hashedPassword,stringPassword)
    }
}

