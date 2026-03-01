import { Controller, Get, Post, Body, Param, Patch, UseGuards } from '@nestjs/common';
import { ProjectsService } from './projects.service';
import { CreateProjectDto, UpdateMilestoneDto, CreateTaskDto } from './dto/projects.dto';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { GetUser } from '../common/decorators/get-user.decorator';
import { RequiresTier } from '../common/decorators';
import { UserTier } from '@prisma/client';

@Controller('projects')
@UseGuards(JwtAuthGuard)
export class ProjectsController {
    constructor(private readonly projectsService: ProjectsService) { }

    @Post()
    @RequiresTier(UserTier.BASIC, UserTier.PREMIUM)
    async create(@GetUser('id') userId: string, @Body() dto: CreateProjectDto) {
        return this.projectsService.createProject(userId, dto);
    }

    @Get()
    async getMyProjects(@GetUser('id') userId: string) {
        return this.projectsService.getMyProjects(userId);
    }

    @Get('recent')
    async getRecent(@GetUser('id') userId: string) {
        return this.projectsService.getRecentProjects(userId);
    }

    @Get(':id')
    async getDetails(@GetUser('id') userId: string, @Param('id') projectId: string) {
        return this.projectsService.getProjectDetails(userId, projectId);
    }

    @Patch('milestones/:id')
    async updateMilestone(
        @GetUser('id') userId: string,
        @Param('id') milestoneId: string,
        @Body() dto: UpdateMilestoneDto,
    ) {
        return this.projectsService.updateMilestone(userId, milestoneId, dto);
    }

    @Post(':id/tasks')
    async createTask(
        @GetUser('id') userId: string,
        @Param('id') projectId: string,
        @Body() dto: CreateTaskDto,
    ) {
        return this.projectsService.createTask(userId, projectId, dto);
    }
}
