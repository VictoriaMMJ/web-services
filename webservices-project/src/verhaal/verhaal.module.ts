import { Module } from '@nestjs/common';
import { VerhaalController } from './verhaal.controller';

@Module({
  controllers: [VerhaalController]
})
export class VerhaalModule {}
