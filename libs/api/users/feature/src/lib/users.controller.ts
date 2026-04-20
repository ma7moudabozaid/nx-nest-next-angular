import {
  Controller,
  Get,
  Patch,
  Delete,
  Param,
  Body,
  Query,
  UseGuards,
  Req,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { UsersService } from '@saas/users-data-access';
import { JwtAuthGuard, RolesGuard, Roles } from '@saas/auth-feature';
import { UserRole } from '@saas/core';
import { UpdateProfileDto, UpdateUserRoleDto } from '@saas/api-interfaces';
import { ApiTags, ApiBearerAuth, ApiOperation, ApiQuery } from '@nestjs/swagger';

@ApiTags('Users')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('users')
export class UsersController {
  constructor(private usersService: UsersService) {}

  // ── My Profile ──────────────────────────────────────────────────────────────

  @ApiOperation({ summary: 'Get my profile' })
  @Get('me')
  getMyProfile(@Req() req: any) {
    return this.usersService.findOne(req.user.id);
  }

  @ApiOperation({ summary: 'Update my profile (name, phone, avatar)' })
  @Patch('me')
  updateMyProfile(@Req() req: any, @Body() dto: UpdateProfileDto) {
    return this.usersService.updateProfile(req.user.id, dto);
  }

  // ── Admin: User Management ───────────────────────────────────────────────────

  @ApiOperation({ summary: '[Admin] List all users with pagination and filters' })
  @ApiQuery({ name: 'skip', required: false })
  @ApiQuery({ name: 'take', required: false })
  @ApiQuery({ name: 'role', required: false, enum: UserRole })
  @ApiQuery({ name: 'search', required: false })
  @UseGuards(RolesGuard)
  @Roles('ADMIN')
  @Get()
  findAll(@Query() query: { skip?: number; take?: number; role?: string; search?: string }) {
    return this.usersService.findAll(query);
  }

  @ApiOperation({ summary: '[Admin] Get user by ID' })
  @UseGuards(RolesGuard)
  @Roles('ADMIN')
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.usersService.findOne(id);
  }

  @ApiOperation({ summary: '[Admin] Update user role' })
  @UseGuards(RolesGuard)
  @Roles('ADMIN')
  @Patch(':id/role')
  updateRole(
    @Req() req: any,
    @Param('id') id: string,
    @Body() dto: UpdateUserRoleDto,
  ) {
    return this.usersService.updateRole(req.user.id, id, dto.role);
  }

  @ApiOperation({ summary: '[Admin] Deactivate a user account' })
  @UseGuards(RolesGuard)
  @Roles('ADMIN')
  @HttpCode(HttpStatus.OK)
  @Patch(':id/deactivate')
  deactivate(@Req() req: any, @Param('id') id: string) {
    return this.usersService.deactivate(req.user.id, id);
  }

  @ApiOperation({ summary: '[Admin] Activate a user account' })
  @UseGuards(RolesGuard)
  @Roles('ADMIN')
  @HttpCode(HttpStatus.OK)
  @Patch(':id/activate')
  activate(@Param('id') id: string) {
    return this.usersService.activate(id);
  }

  @ApiOperation({ summary: '[Admin] Soft-delete a user account' })
  @UseGuards(RolesGuard)
  @Roles('ADMIN')
  @Delete(':id')
  remove(@Req() req: any, @Param('id') id: string) {
    return this.usersService.softDelete(req.user.id, id);
  }
}
