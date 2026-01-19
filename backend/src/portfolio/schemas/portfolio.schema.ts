import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type PortfolioDocument = Portfolio & Document;

class Hero {
  @Prop({ required: true })
  name: string;

  @Prop({ required: true })
  title: string;

  @Prop({ required: true })
  summary: string;

  @Prop()
  cvUrl: string;

  @Prop()
  imageUrl: string;
}

class About {
  @Prop({ required: true })
  content: string;
}

class Skills {
  @Prop({ type: [String], default: [] })
  frontend: string[];

  @Prop({ type: [String], default: [] })
  backend: string[];

  @Prop({ type: [String], default: [] })
  databases: string[];

  @Prop({ type: [String], default: [] })
  tools: string[];

  @Prop({ type: [String], default: [] })
  architecture: string[];
}

class ExperienceItem {
  @Prop({ required: true })
  company: string;

  @Prop({ required: true })
  role: string;

  @Prop({ required: true })
  startDate: Date;

  @Prop()
  endDate: Date;

  @Prop({ type: [String], default: [] })
  achievements: string[];

  @Prop({ required: true })
  order: number;
}

class ProjectItem {
  @Prop({ required: true })
  name: string;

  @Prop({ required: true })
  description: string;

  @Prop({ type: [String], default: [] })
  techStack: string[];

  @Prop()
  demoUrl: string;

  @Prop()
  githubUrl: string;

  @Prop({ required: true })
  order: number;
}

class EducationItem {
  @Prop({ required: true })
  institution: string;

  @Prop({ required: true })
  degree: string;

  @Prop({ required: true })
  field: string;

  @Prop({ required: true })
  startDate: Date;

  @Prop({ required: true })
  endDate: Date;

  @Prop({ required: true })
  order: number;
}

class Contact {
  @Prop({ required: true })
  email: string;

  @Prop()
  linkedin: string;

  @Prop()
  phone: string;

  @Prop()
  github: string;

  @Prop({
    type: [{ type: { type: String }, url: String, label: String }],
    default: [],
  })
  socialLinks: { type: string; url: string; label: string }[];
}

@Schema({ timestamps: true })
export class Portfolio {
  @Prop({ type: Hero, required: true })
  hero: Hero;

  @Prop({ type: About, required: true })
  about: About;

  @Prop({ type: Skills, required: true })
  skills: Skills;

  @Prop({ type: [ExperienceItem], default: [] })
  experience: ExperienceItem[];

  @Prop({ type: [ProjectItem], default: [] })
  projects: ProjectItem[];

  @Prop({ type: [EducationItem], default: [] })
  education: EducationItem[];

  @Prop({ type: Contact, required: true })
  contact: Contact;

  @Prop({ type: Types.ObjectId, ref: 'User' })
  updatedBy: Types.ObjectId;

  @Prop()
  updatedAt: Date;
}

export const PortfolioSchema = SchemaFactory.createForClass(Portfolio);
