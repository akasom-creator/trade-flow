import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateProjectDto, UpdateMilestoneDto, CreateTaskDto } from './dto/projects.dto';
import { ProjectStatus, MilestoneStatus } from '@prisma/client';

@Injectable()
export class ProjectsService {
    constructor(private prisma: PrismaService) { }

    // ============== CREATE PROJECT ==============
    async createProject(userId: string, dto: CreateProjectDto) {
        // 1. Fetch matching rule to get estimates and required milestones
        const rule = await this.prisma.exportRule.findFirst({
            where: {
                productId: dto.productId,
                OR: [
                    { destinationId: dto.destinationId, exportMethod: dto.exportMethod },
                    { destinationId: null, exportMethod: dto.exportMethod },
                    { destinationId: dto.destinationId, exportMethod: null },
                    { destinationId: null, exportMethod: null },
                ],
            },
            include: {
                agencies: { orderBy: { stepOrder: 'asc' } },
                documents: { orderBy: { stepOrder: 'asc' } },
            },
        });

        // 2. Create the project
        const project = await this.prisma.exportProject.create({
            data: {
                userId,
                productId: dto.productId,
                destinationId: dto.destinationId,
                exportMethod: dto.exportMethod,
                quantity: dto.quantity,
                quantityUnit: dto.quantityUnit,
                targetShipDate: dto.targetShipDate ? new Date(dto.targetShipDate) : null,
                estimatedCostMin: rule?.minCostNGN,
                estimatedCostMax: rule?.maxCostNGN,
                estimatedDaysMin: rule?.minDays,
                estimatedDaysMax: rule?.maxDays,
                status: ProjectStatus.DRAFT,
            },
        });

        // 3. Create initial milestones based on rule agencies (steps)
        if (rule && rule.agencies.length > 0) {
            const milestoneData = rule.agencies.map((agencyStep, index) => ({
                projectId: project.id,
                name: `Engage ${agencyStep.agencyId}`, // In real app, join with agency name
                description: agencyStep.purpose,
                order: index,
                status: MilestoneStatus.NOT_STARTED,
            }));

            await this.prisma.projectMilestone.createMany({
                data: milestoneData,
            });
        } else {
            // Default milestones if no specific rule found
            const defaultMilestones = [
                { projectId: project.id, name: 'Documentation', order: 1 },
                { projectId: project.id, name: 'Inspection', order: 2 },
                { projectId: project.id, name: 'Logistics', order: 3 },
                { projectId: project.id, name: 'Shipping', order: 4 },
            ];
            await this.prisma.projectMilestone.createMany({
                data: defaultMilestones,
            });
        }

        return project;
    }

    // ============== GET PROJECTS ==============
    async getMyProjects(userId: string) {
        return this.prisma.exportProject.findMany({
            where: { userId },
            include: {
                product: { select: { name: true } },
                destination: { select: { name: true } },
            },
            orderBy: { updatedAt: 'desc' },
        });
    }

    async getRecentProjects(userId: string) {
        return this.prisma.exportProject.findMany({
            where: { userId },
            take: 5,
            include: {
                product: { select: { name: true } },
                destination: { select: { name: true } },
            },
            orderBy: { updatedAt: 'desc' },
        });
    }

    async getProjectDetails(userId: string, projectId: string) {
        const project = await this.prisma.exportProject.findUnique({
            where: { id: projectId },
            include: {
                product: true,
                destination: true,
                milestones: { orderBy: { order: 'asc' } },
                tasks: { orderBy: { createdAt: 'desc' } },
                documents: true,
            },
        });

        if (!project) throw new NotFoundException('Project not found');
        if (project.userId !== userId) throw new ForbiddenException('Access denied');

        return project;
    }

    // ============== MANAGE MILESTONES ==============
    async updateMilestone(userId: string, milestoneId: string, dto: UpdateMilestoneDto) {
        const milestone = await this.prisma.projectMilestone.findUnique({
            where: { id: milestoneId },
            include: { project: true },
        });

        if (!milestone) throw new NotFoundException('Milestone not found');
        if (milestone.project.userId !== userId) throw new ForbiddenException('Access denied');

        const updated = await this.prisma.projectMilestone.update({
            where: { id: milestoneId },
            data: {
                status: dto.status,
                notes: dto.notes,
                completedAt: dto.status === MilestoneStatus.COMPLETED ? new Date() : null,
            },
        });

        // Update project progress
        await this.updateProjectProgress(milestone.projectId);

        return updated;
    }

    // ============== MANAGE TASKS ==============
    async createTask(userId: string, projectId: string, dto: CreateTaskDto) {
        const project = await this.prisma.exportProject.findUnique({ where: { id: projectId } });
        if (!project || project.userId !== userId) throw new ForbiddenException('Access denied');

        return this.prisma.projectTask.create({
            data: {
                projectId,
                title: dto.title,
                description: dto.description,
                priority: dto.priority || 'MEDIUM',
                dueDate: dto.dueDate ? new Date(dto.dueDate) : null,
            },
        });
    }

    // ============== HELPER ==============
    private async updateProjectProgress(projectId: string) {
        const milestones = await this.prisma.projectMilestone.findMany({
            where: { projectId },
        });

        const completed = milestones.filter(m => m.status === MilestoneStatus.COMPLETED).length;
        const progress = Math.round((completed / milestones.length) * 100);

        await this.prisma.exportProject.update({
            where: { id: projectId },
            data: {
                progress,
                status: progress === 100 ? ProjectStatus.COMPLETED : ProjectStatus.IN_PROGRESS,
            },
        });
    }
}
