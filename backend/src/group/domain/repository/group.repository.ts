import Group from "../entity/Group.js";
import CreateGroupDto from "../dto/create.group.dto.js";

export const GROUP_REPOSITORY = Symbol("GROUP_REPOSITORY");
export default interface GroupRepository{
    create(group:CreateGroupDto):Promise<Group>
    findById(id:string):Promise<Group | null>
    findAll():Promise<Group[]>
    update(group:Group):Promise<Group>
    delete(id:string):Promise<void>
}