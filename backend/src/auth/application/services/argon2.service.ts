import { Injectable } from '@nestjs/common';
import * as argon2 from 'argon2';

@Injectable()
export default class Argon2Service {
  hashPassword = async (password: string) => {
    return await argon2.hash(password);
  };

  comparePasswords = async (hashedPassword: string, stringPassword: string) => {
    return await argon2.verify(hashedPassword, stringPassword);
  };
}

