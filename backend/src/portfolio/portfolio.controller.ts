import { Controller, Get, Patch, Body, UseGuards, Request } from '@nestjs/common';
import { PortfolioService } from './portfolio.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { UpdateHeroDto } from './dto/update-hero.dto';
import { UpdateAboutDto } from './dto/update-about.dto';
import { UpdateSkillsDto } from './dto/update-skills.dto';
import { UpdateExperienceDto } from './dto/update-experience.dto';
import { UpdateProjectsDto } from './dto/update-projects.dto';
import { UpdateEducationDto } from './dto/update-education.dto';
import { UpdateContactDto } from './dto/update-contact.dto';

@Controller('portfolio')
export class PortfolioController {
  constructor(private portfolioService: PortfolioService) {}

  @Get()
  async getPortfolio() {
    return this.portfolioService.getPortfolio();
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  @Patch('hero')
  async updateHero(@Body() updateHeroDto: UpdateHeroDto, @Request() req: any) {
    return this.portfolioService.updateHero(updateHeroDto, req.user.userId);
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  @Patch('about')
  async updateAbout(@Body() updateAboutDto: UpdateAboutDto, @Request() req: any) {
    return this.portfolioService.updateAbout(updateAboutDto, req.user.userId);
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  @Patch('skills')
  async updateSkills(@Body() updateSkillsDto: UpdateSkillsDto, @Request() req: any) {
    return this.portfolioService.updateSkills(updateSkillsDto, req.user.userId);
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  @Patch('experience')
  async updateExperience(@Body() updateExperienceDto: UpdateExperienceDto, @Request() req: any) {
    return this.portfolioService.updateExperience(updateExperienceDto, req.user.userId);
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  @Patch('projects')
  async updateProjects(@Body() updateProjectsDto: UpdateProjectsDto, @Request() req: any) {
    return this.portfolioService.updateProjects(updateProjectsDto, req.user.userId);
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  @Patch('education')
  async updateEducation(@Body() updateEducationDto: UpdateEducationDto, @Request() req: any) {
    return this.portfolioService.updateEducation(updateEducationDto, req.user.userId);
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  @Patch('contact')
  async updateContact(@Body() updateContactDto: UpdateContactDto, @Request() req: any) {
    return this.portfolioService.updateContact(updateContactDto, req.user.userId);
  }
}
