import { Controller } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';

@ApiTags('Property & Mortgage')
@Controller('mortgages')
export class MortgagesController {}
