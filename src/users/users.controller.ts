import {
  Controller,
  Get,
  Param,
  Delete,
  HttpException,
  HttpStatus,
  HttpCode,
} from '@nestjs/common';
import { UsersService } from './users.service';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get(':limit/:offset')
  @HttpCode(200)
  async getAllUsers(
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
        'Invalid parameters for getUsers',
        HttpStatus.BAD_REQUEST,
      );
    }

    const users = await this.usersService.getAllUsers(
      parsedLimit,
      parsedOffset,
    );
    return users;
  }

  @Delete(':userId')
  @HttpCode(201)
  async removeUserFromGroup(@Param('userId') id: string) {
    const parsedId = parseInt(id);
    if (isNaN(parsedId)) {
      throw new HttpException(
        'Invalid parameters for removeUserFromGroup',
        HttpStatus.BAD_REQUEST,
      );
    }

    try {
      await this.usersService.removeUserFromGroup(+id);
      return;
    } catch (error) {
      throw new HttpException(
        error.message || 'Internal server error',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }
}
