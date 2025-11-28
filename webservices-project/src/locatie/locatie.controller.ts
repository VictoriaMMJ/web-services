import { Controller, Get, Param } from '@nestjs/common';
import { LocatieService } from './locatie.service';
import { ParseUserIdPipe } from 'src/auth/pipes/parseUserId.pipe';

@Controller('locaties')
export class LocatieController {
  constructor(private readonly locatieService: LocatieService){}



}
