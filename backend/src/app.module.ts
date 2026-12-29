import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import {UserModule} from "./user/user.module.js"
import { AppService } from './app.service.js';
import { ConfigModule } from '@nestjs/config';
import {drizzle} from "drizzle-orm/node-postgres"
import { DrizzleModule } from '@nestjs/drizzle';
import { GroupModule } from './group/group.module.js';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal:true,
      envFilePath:['.env.local', '.env'],
    }),
    DrizzleModule.forRoot({
      drizzle,
      connection:process.env.DATABASE_URL!,
    }),
    UserModule,
    GroupModule
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
