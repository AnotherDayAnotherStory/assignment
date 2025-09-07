import { Injectable } from '@nestjs/common';
import { DataSource } from 'typeorm';
import { User } from './entities/user.entity';
import { GroupsService } from 'src/groups/groups.service';

@Injectable()
export class UsersService {
  constructor(
    private dataSource: DataSource,
    private groupService: GroupsService,
  ) {}

  getAllUsers = async (skip: number, take: number) => {
    return await this.dataSource.getRepository(User).find({ skip, take });
  };

  countUsersByGroupId = async (groupId: number) => {
    return await this.dataSource
      .getRepository(User)
      .createQueryBuilder('user')
      .leftJoinAndSelect('user.groups', 'group')
      .where('group.id = :groupId', { groupId })
      .getCount();
  };

  removeUserFromGroup = async (id: number) => {
    const user = await this.dataSource
      .getRepository(User)
      .createQueryBuilder('user')
      .leftJoinAndMapMany(
        'user.groups',
        'user_groups_group',
        'group',
        'user.id = :id',
        { id },
      )
      .getOne();

    if (!user) {
      throw new Error('User not found');
    }

    if (user!.groups.length === 0) {
      throw new Error('User is not assigned to any group');
    }

    const queryRunner = this.dataSource.createQueryRunner();

    await queryRunner.connect();
    await queryRunner.startTransaction();
    try {
      const groupId = user!.groups[0].id;

      user!.groups = user!.groups.filter((group) => group.id !== groupId);

      await queryRunner.manager.save(user);

      const usersCount = await this.countUsersByGroupId(groupId);

      if (usersCount === 0) {
        await this.groupService.setGroupToEmpty(groupId, queryRunner);
      }

      queryRunner.commitTransaction();
    } catch (err) {
      await queryRunner.rollbackTransaction();

      throw new Error(
        'Failed to remove user from group due to an internal error' + err,
      );
    } finally {
      await queryRunner.release();
      return { message: 'User removed from group successfully' };
    }
  };
}
