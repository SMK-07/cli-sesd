import { BaseCommand } from "./BaseCommand";
import { ApiService } from "../services/ApiService";
import { Logger } from "../utils/Logger";

export class QuoteCommand extends BaseCommand {
    private api = new ApiService();
    private options: any;

    constructor(options: any = {}) {
        super();
        this.options = options;
    }

    async execute(): Promise<void> {
        try {
            const data = await this.api.get("https://zenquotes.io/api/random");

            if (this.options.json) {
                console.log(JSON.stringify(data, null, 2));
            } else {
                const quote = data[0];
                // Matching requested pattern exactly
                Logger.success(`"${quote.q}"`);
                Logger.info(`- ${quote.a}`);
            }
        } catch (error: any) {
            Logger.error(`Error fetching quote: ${error.message}`);
        }
    }
}
