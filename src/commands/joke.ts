import { BaseCommand } from "./BaseCommand";
import { ApiService } from "../services/ApiService";
import { Logger } from "../utils/Logger";

export class JokeCommand extends BaseCommand {
    private api = new ApiService();
    private options: any;

    constructor(options: any = {}) {
        super();
        this.options = options;
    }

    async execute(): Promise<void> {
        try {
            const data = await this.api.get('https://v2.jokeapi.dev/joke/Programming');

            if (this.options.json) {
                console.log(JSON.stringify(data, null, 2));
            } else {
                if (data.type === 'single') {
                    Logger.info(data.joke);
                } else {
                    Logger.info(data.setup);
                    Logger.warn(data.delivery);
                }
            }
        } catch (error: any) {
            Logger.error(`Error fetching joke: ${error.message}`);
        }
    }
}
