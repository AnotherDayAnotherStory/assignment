import {
  Controller,
  Get,
  Param,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import { GroupsService } from './groups.service';

@Controller('groups')
export class GroupsController {
  constructor(private readonly groupsService: GroupsService) {}

  @Get(':limit/:offset')
  async getAllGroups(
    @Param('limit') limit: string,
    @Param('offset') offset: string,
  ) {
    const parsedLimit = parseInt(limit);
    const parsedOffset = parseInt(offset);

    if (
      isNaN(parsedLimit) ||
      isNaN(parsedOffset) ||
      parsedLimit <= 0 ||
      parsedOffset < 0
    ) {
      throw new HttpException(
        'Invalid parameters for getAllGroups',
        HttpStatus.BAD_REQUEST,
      );
    }

    return await this.groupsService.getAllGroups(parsedLimit, parsedOffset);
  }
}
