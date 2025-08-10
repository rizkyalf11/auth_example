import { Body, Controller, Get, Post, Query, Req } from '@nestjs/common';
import { AuthService } from './auth.service';
import { LoginDto, RegisterDto } from './dto/auth.dto';
import { type Request } from 'express';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('/register')
  create(@Body() registerDto: RegisterDto) {
    return this.authService.create(registerDto);
  }

  @Post('login')
  login(@Body() payload: LoginDto, @Req() req: Request) {
    console.log('payload login', payload);
    return this.authService.login(payload, req.headers['x-api-key']);
  }

  @Get('/checkuser')
  checkUser(
    @Query('email') email: string,
    @Query('provider') provider: string,
  ) {
    return this.authService.checkUserExist(email, provider);
  }
}
