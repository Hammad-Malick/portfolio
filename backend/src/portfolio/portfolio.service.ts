import { Injectable, NotFoundException, OnModuleInit } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Portfolio, PortfolioDocument } from './schemas/portfolio.schema';
import { UpdateHeroDto } from './dto/update-hero.dto';
import { UpdateAboutDto } from './dto/update-about.dto';
import { UpdateSkillsDto } from './dto/update-skills.dto';
import { UpdateExperienceDto } from './dto/update-experience.dto';
import { UpdateProjectsDto } from './dto/update-projects.dto';
import { UpdateEducationDto } from './dto/update-education.dto';
import { UpdateContactDto } from './dto/update-contact.dto';

@Injectable()
export class PortfolioService implements OnModuleInit {
  constructor(
    @InjectModel(Portfolio.name) private portfolioModel: Model<PortfolioDocument>,
  ) {}

  async onModuleInit() {
    // Create default portfolio if none exists
    await this.createDefaultPortfolio();
  }

  async getPortfolio(): Promise<PortfolioDocument> {
    const portfolio = await this.portfolioModel.findOne().exec();
    if (!portfolio) {
      throw new NotFoundException('Portfolio not found');
    }
    return portfolio;
  }

  async updateHero(updateHeroDto: UpdateHeroDto, userId: string): Promise<PortfolioDocument> {
    const portfolio = await this.getPortfolio();
    portfolio.hero = { ...portfolio.hero, ...updateHeroDto };
    portfolio.updatedBy = userId as any;
    return portfolio.save();
  }

  async updateAbout(updateAboutDto: UpdateAboutDto, userId: string): Promise<PortfolioDocument> {
    const portfolio = await this.getPortfolio();
    portfolio.about = updateAboutDto;
    portfolio.updatedBy = userId as any;
    return portfolio.save();
  }

  async updateSkills(updateSkillsDto: UpdateSkillsDto, userId: string): Promise<PortfolioDocument> {
    const portfolio = await this.getPortfolio();
    portfolio.skills = { ...portfolio.skills, ...updateSkillsDto };
    portfolio.updatedBy = userId as any;
    return portfolio.save();
  }

  async updateExperience(updateExperienceDto: UpdateExperienceDto, userId: string): Promise<PortfolioDocument> {
    const portfolio = await this.getPortfolio();
    portfolio.experience = updateExperienceDto.experience as any;
    portfolio.updatedBy = userId as any;
    return portfolio.save();
  }

  async updateProjects(updateProjectsDto: UpdateProjectsDto, userId: string): Promise<PortfolioDocument> {
    const portfolio = await this.getPortfolio();
    portfolio.projects = updateProjectsDto.projects as any;
    portfolio.updatedBy = userId as any;
    return portfolio.save();
  }

  async updateEducation(updateEducationDto: UpdateEducationDto, userId: string): Promise<PortfolioDocument> {
    const portfolio = await this.getPortfolio();
    portfolio.education = updateEducationDto.education as any;
    portfolio.updatedBy = userId as any;
    return portfolio.save();
  }

  async updateContact(updateContactDto: UpdateContactDto, userId: string): Promise<PortfolioDocument> {
    const portfolio = await this.getPortfolio();
    portfolio.contact = { ...portfolio.contact, ...updateContactDto };
    portfolio.updatedBy = userId as any;
    return portfolio.save();
  }

  private async createDefaultPortfolio() {
    const existingPortfolio = await this.portfolioModel.findOne().exec();
    
    if (!existingPortfolio) {
      const defaultPortfolio = new this.portfolioModel({
        hero: {
          name: 'Muhammad Hammad Malick',
          title: 'Software Engineer',
          summary: 'Results-driven Senior Web Developer with 4+ years of experience building scalable web applications using Angular, Node.js and modern full-stack technologies. Proven expertise in ERP and POS systems, UI/UX design, and high-performance backend APIs.',
          cvUrl: '/assets/cv.pdf',
          imageUrl: '',
        },
        about: {
          content: 'Results-driven Senior Web Developer with 4+ years of experience building scalable web applications using Angular, Node.js and modern full-stack technologies. Proven expertise in ERP and POS systems, UI/UX design, and high-performance backend APIs. Known for innovative thinking, clean code, and leading teams through impactful software solutions. Passionate about building exceptional digital experiences and continuously enhancing skills for global tech opportunities.',
        },
        skills: {
          frontend: ['Angular', 'React', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3', 'jQuery', 'Bootstrap'],
          backend: ['Node.js', 'NestJS'],
          databases: ['MongoDB', 'MySQL'],
          tools: ['Git', 'GitHub', 'Bitbucket', 'Postman', 'Jira', 'AWS', 'Linux'],
          architecture: ['Clean Architecture', 'RESTful APIs', 'Socket.io', 'Pusher', 'TypeORM', 'PWA'],
        },
        experience: [
          {
            company: 'TPLEX',
            role: 'Senior Software Engineer',
            startDate: new Date('2023-04-01'),
            endDate: null,
            achievements: [
              'Developed and maintained enterprise-grade Angular apps like Rhithm, Dicem, Digi-Mi, and ChairmanGPT',
              'Built complex UIs with Angular, SSR, RxJS, and real-time updates using Pusher',
              'Implemented multi-tenant logic and advanced user management',
              'Ensured accessibility (WCAG) and passed HackerOne security standards',
              'Delivered cross-platform experiences (web, mobile, desktop) using PWA principles',
              'Collaborated with AI and backend teams to integrate chatbot and analytics features',
            ],
            order: 1,
          },
          {
            company: 'PAZ Technologies',
            role: 'Software Engineer',
            startDate: new Date('2021-04-01'),
            endDate: new Date('2023-03-01'),
            achievements: [
              'Developed ERP modules (finance, HR, inventory) using Angular and NestJS',
              'Developed and optimized responsive front-end interfaces using Angular and NestJS for a global travel and social networking app',
              'Built POS system with hybrid UI using Angular and real-time data sync via Firebase and Socket.io',
              'Implemented secure login and authentication systems using JWT and refresh tokens',
              'Optimized performance with Angular lazy loading and modular code organization',
            ],
            order: 2,
          },
          {
            company: 'Minibig Technology',
            role: 'Software Developer',
            startDate: new Date('2020-11-01'),
            endDate: new Date('2021-02-01'),
            achievements: [
              'Developed Angular front-end for e-commerce platform using Angular 9 and Bootstrap',
              'Integrated REST APIs and improved frontend code structure using SCSS and routing strategies',
            ],
            order: 3,
          },
          {
            company: 'Seasol Consultancy',
            role: 'Junior Web Developer',
            startDate: new Date('2019-11-01'),
            endDate: new Date('2020-11-01'),
            achievements: [
              'Contributed to POS and ERP development using Angular 7, ASP.NET Web API, and SQL Server',
              'Built invoice generation, dashboard charts, and stored procedures',
            ],
            order: 4,
          },
        ],
        projects: [
          {
            name: 'Rhithm - Student Engagement Platform',
            description: 'Developed Angular front-end for a student check-in tool with real-time updates using Pusher. Integrated background job scheduling with Hangfire and ensured security compliance (HackerOne) and implemented WCAG accessibility standards.',
            techStack: ['Angular', 'Pusher', 'Hangfire', 'HackerOne'],
            demoUrl: '',
            githubUrl: '',
            order: 1,
          },
          {
            name: 'Dicem - AI-Based Student Analytics',
            description: 'Built Angular components connected to real-time data streams via a modular backend. Delivered predictive analytics and enforced security and accessibility compliance. Ensured visual consistency and accessibility standards.',
            techStack: ['Angular', 'Real-time APIs', 'AI Analytics', 'WCAG'],
            demoUrl: '',
            githubUrl: '',
            order: 2,
          },
          {
            name: 'Digi-Mi - SaaS Digital Card Application',
            description: 'Developed multi-tenant modules in Angular with SSR and Azure AD SSO integration. Built dynamic user role management and data filtering. Optimized UI performance with lazy loading and reusable components.',
            techStack: ['Angular', 'SSR', 'Azure AD', 'Multi-tenant'],
            demoUrl: '',
            githubUrl: '',
            order: 3,
          },
          {
            name: 'ChairmanGPT - AI Chatbot Application',
            description: 'Built cross-platform Angular front-end (web, iOS, Android, desktop) supporting Urdu/English voice and text chat. Integrated chatbot APIs and supported PWA experience with fast, responsive UI. Ensured visual consistency across screen sizes using modern layout techniques.',
            techStack: ['Angular', 'PWA', 'Chatbot APIs', 'Multi-language'],
            demoUrl: '',
            githubUrl: '',
            order: 4,
          },
          {
            name: 'RoamBuddy',
            description: 'Built responsive UI components for trip creation, itinerary viewing, and booking workflows. Integrated interactive maps and real-time travel updates. Collaborated with backend in GraphQL front-end and travel APIs and user data. Ensured smooth UX across devices with PWA-ready features.',
            techStack: ['Angular', 'GraphQL', 'Maps API', 'PWA'],
            demoUrl: '',
            githubUrl: '',
            order: 5,
          },
          {
            name: 'ERP System - Reanda HZA Chartered Accountants',
            description: 'Developed Angular modules for accounting, HR, payroll, and document workflows. Built secure REST APIs in NestJS for roles, approvals, and business logic. Integrated dashboards and optimized API performance with file loading and caching API tuning.',
            techStack: ['Angular', 'NestJS', 'REST APIs', 'ERP'],
            demoUrl: '',
            githubUrl: '',
            order: 6,
          },
        ],
        education: [
          {
            institution: 'Sindh Madressatul Islam University (SMIU)',
            degree: 'Bachelor of Science',
            field: 'Computer Science',
            startDate: new Date('2018-08-01'),
            endDate: new Date('2022-08-01'),
            order: 1,
          },
        ],
        contact: {
          email: 'hammadmalick13@gmail.com',
          linkedin: 'https://www.linkedin.com/in/muhammad-hammad-malick-651631131/',
          phone: '+923202282390',
          github: 'https://github.com/hammadmalick',
          socialLinks: [
            { type: 'phone', url: 'tel:+923202282390', label: 'Phone' },
            { type: 'linkedin', url: 'https://www.linkedin.com/in/muhammad-hammad-malick-651631131/', label: 'LinkedIn' },
            { type: 'github', url: 'https://github.com/hammadmalick', label: 'GitHub' },
          ],
        },
      });

      await defaultPortfolio.save();
      console.log('✅ Professional portfolio seeded with comprehensive data');
    }
  }
}
