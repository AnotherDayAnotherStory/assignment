import { Module } from '@nestjs/common';
import { UsersModule } from './users/users.module';
import { GroupsModule } from './groups/groups.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '@nestjs/config';
import { User } from './users/entities/user.entity';
import { Group } from './groups/entities/group.entity';

@Module({
  imports: [
    UsersModule,
    GroupsModule,
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: process.env.DATABASE_HOST! || 'localhost',
      port: parseInt(process.env.DATABASE_PORT!) || 3306,
      username: process.env.DATABASE_USERNAME! || 'user',
      password: process.env.DATABASE_PASSWORD! || 'password',
      database: process.env.DATABASE_NAME! || 'mydatabase',
      entities: [User, Group],
      synchronize: true,
      autoLoadEntities: true,
    }),
    ConfigModule.forRoot({
      isGlobal: true,
    }),
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
