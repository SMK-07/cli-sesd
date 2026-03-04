import axios from 'axios';

export class QuoteService {
    private readonly apiUrl = 'https://api.quotable.io/random';

    async getRandomQuote(): Promise<any> {
        const response = await axios.get(this.apiUrl);
        return response.data;
    }
}
