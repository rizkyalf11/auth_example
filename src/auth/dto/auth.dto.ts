import { PickType } from '@nestjs/mapped-types';
import { IsIn, IsNotEmpty, IsOptional } from 'class-validator';
import { UserDto } from 'src/user/dto/user.dto';

export class CheckUserDto {
  @IsNotEmpty()
  email: string;

  @IsNotEmpty()
  provider: string;
}

export class RegisterDto extends PickType(UserDto, ['email', 'password']) {}
export class LoginDto extends PickType(UserDto, ['email']) {
  @IsOptional()
  password?: string;

  @IsNotEmpty()
  @IsIn(['credentials', 'google'])
  provider: string;
}
