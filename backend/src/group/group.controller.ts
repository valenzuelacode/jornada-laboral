import { Controller } from '@nestjs/common';
import { GroupService } from './group.service.js';

@Controller('group')
export class GroupController {
  constructor(private readonly groupService: GroupService) {}
}
