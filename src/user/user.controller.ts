import {
  Body,
  Controller,
  Get,
  Param,
  Put,
  Req,
  UseGuards,
} from '@nestjs/common';
import { JwtPayload, ROLE } from 'src/auth/interface/auth.interface';
import { Roles } from 'src/auth/roles.decorator';
import { RolesGuard } from 'src/auth/roles.guard';
import { JwtAuthGuard } from '../auth/auth.guard';
import { UpdateUserDto, UpdateUserDtoAdmin } from './dto/user.dto';
import { UserService } from './user.service';

@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(ROLE.SUPER_ADMIN)
  @Get()
  findAll() {
    return this.userService.findAll();
  }

  @UseGuards(JwtAuthGuard)
  @Get('profile')
  getProfile(@Req() req: { user: JwtPayload }) {
    const { id } = req.user;
    return this.userService.getProfile(id);
  }

  @UseGuards(JwtAuthGuard)
  @Put('profile/update')
  updateMyProfile(
    @Req() req: { user: JwtPayload },
    @Body() payload: UpdateUserDto,
  ) {
    return this.userService.updateProfile(req.user, payload);
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(ROLE.SUPER_ADMIN)
  @Put(':id/update')
  updateProfile(@Param('id') id: string, @Body() payload: UpdateUserDtoAdmin) {
    return this.userService.updateUser(Number(id), payload);
  }
}
