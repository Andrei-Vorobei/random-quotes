import { Injectable } from '@nestjs/common';
import { QuotesRestProvider } from './quotes-rest.provider';

@Injectable()
export class QuotesService {
  constructor(private quotesRestProvider: QuotesRestProvider) {}

  public async getRandomQuote() {
    return this.quotesRestProvider.getRandomQuote();
  }
}