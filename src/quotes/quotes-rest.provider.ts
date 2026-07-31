import { Injectable } from '@nestjs/common';
import 'isomorphic-fetch';

interface QuotesResponse {
  quote: string; author: string;
}

@Injectable()
export class QuotesRestProvider {
  private readonly url = 'https://quotes-api.prakticum-team.ru/quotes/random';

  public async getRandomQuote() {
    const response = await fetch(this.url);
    const data: QuotesResponse = await response.json();

    return `${data.quote} — ${data.author}`;
  }
}