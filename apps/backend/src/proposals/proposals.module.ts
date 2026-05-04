import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProposalsController } from './proposals.controller';
import { ProposalsService } from './proposals.service';
import { Proposal } from './proposals.entity';
import { User } from 'src/users/users.entity';
import { Status } from 'src/statuses/statuses.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Proposal, User, Status])],
  controllers: [ProposalsController],
  providers: [ProposalsService],
})
export class ProposalsModule {}
