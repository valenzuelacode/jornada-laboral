
export class CreateUserError extends Error{
    constructor(message:string){
        super(message)
        this.name = "CreateUserError"
        Object.setPrototypeOf(this,CreateUserError.prototype)
    }
}

export class CreateUserDbError extends Error{
    constructor(message:string){
        super(message)
        this.name = "CreateUserDbError"
        Object.setPrototypeOf(this,CreateUserDbError.prototype)
    }
}