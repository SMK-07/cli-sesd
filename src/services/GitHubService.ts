import axios from 'axios';

export class GitHubService {
    private readonly baseUrl = 'https://api.github.com/users';

    async getUserInfo(username: string): Promise<any> {
        const response = await axios.get(`${this.baseUrl}/${username}`);
        return response.data;
    }
}
