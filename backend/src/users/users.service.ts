import { Injectable, OnModuleInit } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import * as bcrypt from 'bcrypt';
import { User, UserDocument } from './schemas/user.schema';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class UsersService implements OnModuleInit {
  constructor(
    @InjectModel(User.name) private userModel: Model<UserDocument>,
    private configService: ConfigService,
  ) {}

  async onModuleInit() {
    // Create default admin user if none exists
    await this.createDefaultAdmin();
  }

  async findByEmail(email: string): Promise<UserDocument | null> {
    return this.userModel.findOne({ email: email.toLowerCase() }).exec();
  }

  async findById(id: string): Promise<UserDocument | null> {
    return this.userModel.findById(id).exec();
  }

  async create(email: string, password: string, role = 'admin'): Promise<UserDocument> {
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = new this.userModel({
      email: email.toLowerCase(),
      password: hashedPassword,
      role,
    });
    return user.save();
  }

  async validatePassword(plainPassword: string, hashedPassword: string): Promise<boolean> {
    return bcrypt.compare(plainPassword, hashedPassword);
  }

  private async createDefaultAdmin() {
    const adminEmail = this.configService.get<string>('ADMIN_EMAIL') || 'admin@portfolio.com';
    const existingAdmin = await this.findByEmail(adminEmail);

    if (!existingAdmin) {
      const adminPassword = this.configService.get<string>('ADMIN_PASSWORD') || 'Admin@123456';
      await this.create(adminEmail, adminPassword, 'admin');
      console.log(`✅ Default admin created: ${adminEmail}`);
    }
  }
}
