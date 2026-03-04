import { BaseCommand } from "./BaseCommand";
import { ApiService } from "../services/ApiService";
import { Logger } from "../utils/Logger";

export class GitHubCommand extends BaseCommand {
    private api = new ApiService();
    private username: string;
    private options: any;

    constructor(username: string, options: any) {
        super();
        this.username = username;
        this.options = options;
    }

    async execute(): Promise<void> {
        try {
            const data = await this.api.get(`https://api.github.com/users/${this.username}`);

            if (this.options.json) {
                console.log(JSON.stringify(data, null, 2));
            } else {
                Logger.info(`GitHub User: ${data.login}`);
                Logger.warn(`Name: ${data.name || 'N/A'}`);
                Logger.warn(`Bio: ${data.bio || 'N/A'}`);
                Logger.warn(`Public Repos: ${data.public_repos}`);
                Logger.warn(`Followers: ${data.followers}`);
                Logger.warn(`URL: ${data.html_url}`);
            }
        } catch (error: any) {
            Logger.error(`Error fetching GitHub user: ${error.response?.data?.message || error.message}`);
        }
    }
}
