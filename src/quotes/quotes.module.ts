import { Module } from '@nestjs/common';
import { QuotesService } from './quotes.service';
import { QuotesController } from './quotes.controller';
import { QuotesRestProvider } from './quotes-rest.provider';

@Module({
  controllers: [QuotesController],
  providers: [QuotesService, QuotesRestProvider],
})
export class QuotesModule {}