import { Controller,Post,Req } from '@nestjs/common';
import type { Request } from 'express';
import { UserService } from './user.service.js';

@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Post("/new")
  async createUser(@Req() request: Request)
  {
    console.log("request.body",request.body)
    return "Usuario creado";
  }
}
