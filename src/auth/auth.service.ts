/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-call */
import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { SignUpDto } from 'src/dto/register.dto';
import { UsersService } from 'src/users/users.service';
import { LoginDto } from 'src/dto/login.dto';
import { VerifyOtpDto } from 'src/dto/verify.dto';

@Injectable()
export class AuthService {
  constructor(private userService: UsersService) {}

  private generateOtp(): string {
    return Math.floor(100000 + Math.random() * 900000).toString();
  }

  async signup(dto: SignUpDto) {
    const { email, phone, referralCode } = dto;
    if (!email && !phone) {
      throw new BadRequestException();
    }
    const existingUser = await this.userService.findByEmailOrPhone(
      email,
      phone,
    );
    if (existingUser) {
      throw new ConflictException('User already exists');
    }
    const otp = this.generateOtp();
    const otpExpiresAt = new Date(Date.now() + 5 * 60 * 1000);

    const user = await this.userService.create({
      email,
      phone,
      referralCode,
      otp,
      otpExpiresAt,
    });
    return {
      message: 'OTP Sent successfully!',
      userId: user.id,
    };
  }

  async login(dto: LoginDto) {
    const { identifier } = dto;

    const user = await this.userService.findByIdentifier(identifier);

    if (!user) {
      throw new NotFoundException('User not found');
    }

    if (!user.isVerified) {
      throw new BadRequestException('Account not verified');
    }

    const otp = this.generateOtp();
    const otpExpiresAt = new Date(Date.now() + 5 * 60 * 1000);

    user.otp = otp;
    user.otpExpiresAt = otpExpiresAt;

    await this.userService.save(user);

    return {
      message: 'Login OTP sent successfully',
      otp, // remove in production
    };
  }

  async verifyLogin(dto: VerifyOtpDto) {
    const { identifier, otp } = dto;

    const user = await this.userService.findByIdentifier(identifier);

    if (!user) {
      throw new NotFoundException('User not found');
    }

    if (user.otp !== otp) {
      throw new BadRequestException('Invalid OTP');
    }

    if (!user.otpExpiresAt || user.otpExpiresAt < new Date()) {
      throw new BadRequestException('OTP expired');
    }

    user.otp = null;
    user.otpExpiresAt = null;

    await this.userService.save(user);

    return {
      message: 'Login successful',
      userId: user.id,
      role: user.role,
    };
  }
}
