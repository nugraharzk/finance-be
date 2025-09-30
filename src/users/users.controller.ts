
import { Controller, Get, UseGuards } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/guards/jwt.guard';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { AuthenticatedUser } from '../auth/types/jwt-payload.interface';

@ApiTags('Users & Households')
@Controller('me')
export class UsersController {
  @UseGuards(JwtAuthGuard)
  @Get()
  async me(@CurrentUser() user: AuthenticatedUser) {
    return { user };
  }
}
