import { Injectable } from '@nestjs/common';
import { Group } from './entities/group.entity';
import { DataSource, QueryRunner, Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';

@Injectable()
export class GroupsService {
  constructor(
    @InjectRepository(Group)
    private groupRepository: Repository<Group>,
  ) {}

  getGroupById(id: number) {
    return this.groupRepository.findOneBy({ id });
  }

  getAllGroups = async (skip: number, take: number) => {
    return this.groupRepository.find({ skip, take });
  };

  setGroupToEmpty = async (groupId: number, queryRunner: QueryRunner) => {
    return await queryRunner.manager.update(
      Group,
      { id: groupId },
      { status: 'empty' },
    );
  };
}
