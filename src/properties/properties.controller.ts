import { Controller, Get } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';

@ApiTags('Property & Mortgage')
@Controller('properties')
export class PropertiesController { @Get() list() { return []; } }
