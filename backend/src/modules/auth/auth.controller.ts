import { Controller, Post, Body, Get, Query } from '@nestjs/common';
import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('login')
  login(@Body() loginDto: LoginDto) {
    return this.authService.login(loginDto);
  }

  @Get('validate')
  async validate(@Query('userId') userId: number) {
    const user = await this.authService.validateUser(userId);
    if (!user) {
      return { valid: false };
    }
    return {
      valid: true,
      user: {
        id: user.id,
        username: user.username,
        name: user.name,
      },
    };
  }
}
