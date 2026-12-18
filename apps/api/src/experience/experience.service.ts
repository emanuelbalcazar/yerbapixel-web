import { Injectable } from '@nestjs/common';
import type { ExperienceItem as ExperienceRow } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service.js';
import { ExperienceItem } from './entities/experience-item.entity.js';

@Injectable()
export class ExperienceService {

    constructor(private readonly prisma: PrismaService) {}

    findAll(): Promise<ExperienceRow[]> {
        return ExperienceItem.findAll(this.prisma);
    }
}
