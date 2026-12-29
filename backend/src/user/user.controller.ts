import { Controller, Post, Req } from '@nestjs/common';
import type { Request } from 'express';
import { UserService } from './user.service.js';
import { CreateUserError } from './domain/errors/user.errors.js';
import { NewUserValidator } from './validators/new.user.validator.js';
import UserDTO from './domain/dto/user.dto.js';

@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService) { }

  @Post('/new')
  async createUser(@Req() request: Request) {

    const NEW_USER_VALIDATOR = await NewUserValidator.safeParseAsync(request.body);

    if (!NEW_USER_VALIDATOR.success) {
      return {
        success: false,
        error: {
          code: "VALIDATION_ERROR",
          message: "Invalid request data",
          details: NEW_USER_VALIDATOR.error.flatten()
        }
      }
    }

    try {
      const user: UserDTO = await this.userService.createUser(NEW_USER_VALIDATOR.data)
      return user;
    } catch (err: unknown) {
      if (err instanceof CreateUserError) {
        console.log(err.message)
        console.log(err.name)
      } else {
        console.log("generic error: ", err)
      }
    }

  }
}
