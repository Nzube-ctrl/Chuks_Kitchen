import { Injectable } from '@nestjs/common';
import { User } from 'src/entities/user.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

interface CreateUserParams {
  email?: string;
  phone?: string;
  referralCode?: string;
  otp: string;
  otpExpiresAt: Date;
}

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User) private readonly userRepo: Repository<User>,
  ) {}

  //   async findByEmailOrPhone(email?: string, phone?: string) {
  //     return this.userRepo.findOne({
  //       where: [{ email }, { phone }],
  //     });
  //   }

  async create(params: CreateUserParams): Promise<User> {
    const user = this.userRepo.create({
      email: params.email,
      phone: params.phone,
      referralCode: params.referralCode,
      otp: params.otp,
      otpExpiresAt: params.otpExpiresAt,
      isVerified: false,
    });

    return await this.userRepo.save(user);
  }

  async findByEmailOrPhone(email?: string, phone?: string) {
    return this.userRepo.findOne({
      where: [...(email ? [{ email }] : []), ...(phone ? [{ phone }] : [])],
    });
  }

  async findByIdentifier(identifier: string) {
    return this.userRepo.findOne({
      where: [{ email: identifier }, { phone: identifier }],
    });
  }

  async save(user: User): Promise<User> {
    return this.userRepo.save(user);
  }
}
