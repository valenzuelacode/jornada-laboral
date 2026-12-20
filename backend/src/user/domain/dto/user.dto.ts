export default class UserDTO 
{
   id:number
   firstName:string
   lastName:string
   phoneNumber:string | null
   email:string
   address:string | null
   weeklyHours:number
   maxExtraHours:number
   isActive:boolean
   changePassword:boolean
}