import { Controller, Post, Req } from '@nestjs/common';
import type { Request } from 'express';
import { UserService } from './user.service.js';
import { CreateUserError } from './domain/errors/user.interface.errors.js';
@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Post('/new')
  async createUser(@Req() request: Request) {

    try{
      console.log('request.body', request.body);
      return 'Usuario creado';
    }catch(err:unknown){
      if(err instanceof CreateUserError){
        console.log(err.message)
        console.log(err.name)
      }else{
        console.log("generic error: ",err)
      }
    }

  }
}
