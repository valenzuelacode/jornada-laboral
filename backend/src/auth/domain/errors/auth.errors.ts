export class SessionNotFoundError extends Error{
   constructor(message:string){
      super(message);
      this.name = "SessionNotFoundError"
      Object.setPrototypeOf(this,SessionNotFoundError.prototype)
   }
}

export class SessionCreationError extends Error{
   constructor(message:string){
      super(message);
      this.name = "SessionCreationError"
      Object.setPrototypeOf(this,SessionCreationError.prototype)
   }
}

export class SessionUpdateError extends Error{
   constructor(message:string){
      super(message);
      this.name = "SessionUpdateError"
      Object.setPrototypeOf(this,SessionUpdateError.prototype)
   }
}

export class AccessTokenCreationError extends Error{
   constructor(message:string){
      super(message);
      this.name = "AccessTokenCreationError"
      Object.setPrototypeOf(this,AccessTokenCreationError.prototype)
   }
}

export class AccessTokenVerificationError extends Error{
   constructor(message:string){
      super(message);
      this.name = "AccessTokenVerificationError"
      Object.setPrototypeOf(this,AccessTokenVerificationError.prototype)
   }
}

export class RefreshTokenNotFoundError extends Error{
   constructor(message:string){
      super(message);
      this.name = "RefreshTokenNotFoundError"
      Object.setPrototypeOf(this,RefreshTokenNotFoundError.prototype)
   }
}

export class RefreshTokenCreationError extends Error{
   constructor(message:string){
      super(message);
      this.name = "RefreshTokenCreationError"
      Object.setPrototypeOf(this,RefreshTokenCreationError.prototype)
   }
}