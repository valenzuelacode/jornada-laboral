import { Injectable } from "@nestjs/common";
import GroupRepository from "@/group/domain/repository/group.repository.js";
import Group from "@/group/domain/entity/Group.js";
import CreateGroupDto from "@/group/domain/dto/create.group.dto.js";
import { InjectDrizzle } from '@nestjs/drizzle';
import type { NodePgDatabase } from 'drizzle-orm/node-postgres';

@Injectable()
export default class GroupRepositoryPg implements GroupRepository
{
   constructor(
      @InjectDrizzle()
      private readonly db:NodePgDatabase
   )
   {}
   async create(group:CreateGroupDto):Promise<Group>
   {
      throw new Error("Method not implemented.");
   }
   async findById(id:string):Promise<Group | null>
   {
      throw new Error("Method not implemented.");
   }
   async findAll():Promise<Group[]>
   {
      throw new Error("Method not implemented.");
   }
   async update(group:Group):Promise<Group>
   {
      throw new Error("Method not implemented.");
   }
   async delete(id:string):Promise<void>
   {
      throw new Error("Method not implemented.");
   }
}