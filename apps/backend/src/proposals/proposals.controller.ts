import {
  BadRequestException,
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Put,
  Query,
  Req,
  UploadedFiles,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { FileFieldsInterceptor } from '@nestjs/platform-express';
import { ProposalsService } from './proposals.service';
import {
  CreateProposalDto,
  UpdateProposalDto,
  UpdateProposalStatusDto,
} from './dto/proposals.dto';
import { AuthGuard } from 'src/auth/auth.guard';
import type { Request } from 'express';
import { checkParams } from 'src/shared/utils';

@Controller('proposals')
export class ProposalsController {
  constructor(private readonly proposalsService: ProposalsService) {}

  @Get()
  getProposals(
    @Query('idUser') idUser?: string,
    @Query('categoryId') categoryId?: string,
    @Query('statusId') statusId?: string,
    @Query('city') city?: string,
  ) {
    const params = checkParams({ idUser, categoryId, statusId }) as {
      idUser?: number;
      categoryId?: number;
      statusId?: number;
    };

    const trimmedCity = city?.trim();
    if (trimmedCity) {
      return this.proposalsService.findByFilters({
        ...params,
        city: trimmedCity,
      });
    }

    return this.proposalsService.findByFilters(params);
  }

  @Get(':id')
  getProposalsById(@Param('id', ParseIntPipe) id: number) {
    return this.proposalsService.findOne(id);
  }

  @Post()
  @UseGuards(AuthGuard)
  @UseInterceptors(
    FileFieldsInterceptor([
      { name: 'financialModel', maxCount: 1 },
      { name: 'businessPlan', maxCount: 1 },
      { name: 'projectPresentation', maxCount: 1 },
    ]),
  )
  createProposal(
    @Body() proposal: CreateProposalDto,
    @Req() req: Request & { user: { id: number } },
    @UploadedFiles()
    files: {
      financialModel?: Express.Multer.File[];
      businessPlan?: Express.Multer.File[];
      projectPresentation?: Express.Multer.File[];
    },
  ) {
    return this.proposalsService.create(proposal, req.user.id, files ?? {});
  }

  @Put(':id')
  @UseGuards(AuthGuard)
  @UseInterceptors(
    FileFieldsInterceptor([
      { name: 'financialModel', maxCount: 1 },
      { name: 'businessPlan', maxCount: 1 },
      { name: 'projectPresentation', maxCount: 1 },
    ]),
  )
  updateProposal(
    @Param('id', ParseIntPipe) id: number,
    @Body() proposal: UpdateProposalDto,
    @UploadedFiles()
    files: {
      financialModel?: Express.Multer.File[];
      businessPlan?: Express.Multer.File[];
      projectPresentation?: Express.Multer.File[];
    },
  ) {
    return this.proposalsService.update(id, proposal, files ?? {});
  }
  @Put(':id/status')
  @UseGuards(AuthGuard)
  updateProposalStatus(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateProposalStatusDto,
  ) {
    return this.proposalsService.updateStatus(id, dto.statusId);
  }

  @Delete(':id')
  @UseGuards(AuthGuard)
  deleteProposal(@Param('id', ParseIntPipe) id: number) {
    return this.proposalsService.remove(id);
  }
}
