import axios from 'axios';

export class JokeService {
    private readonly apiUrl = 'https://v2.jokeapi.dev/joke/Programming';

    async getRandomJoke(): Promise<any> {
        const response = await axios.get(this.apiUrl);
        return response.data;
    }
}
