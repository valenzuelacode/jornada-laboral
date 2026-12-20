export class User{
    id:number
    firstName:string
    lastName:string
    phoneNumber:string | null
    email:string
    address:string | null
    password:string
    weeklyHours:number
    maxExtraHours:number
    isActive:boolean
    changePassword:boolean
}