import { BaseCommand } from "./BaseCommand";
import { ApiService } from "../services/ApiService";
import { Logger } from "../utils/Logger";

export class IpCommand extends BaseCommand {
    private api = new ApiService();
    private options: any;

    constructor(options: any = {}) {
        super();
        this.options = options;
    }

    async execute(): Promise<void> {
        try {
            const ipData = await this.api.get('https://api.ipify.org?format=json');
            const ip = ipData.ip;
            const details = await this.api.get(`https://ipapi.co/${ip}/json/`);

            if (this.options.json) {
                console.log(JSON.stringify(details, null, 2));
            } else {
                Logger.info(`IP Information:`);
                Logger.warn(`IP Address: ${ip}`);
                Logger.warn(`City: ${details.city}`);
                Logger.warn(`Region: ${details.region}`);
                Logger.warn(`Country: ${details.country_name}`);
                Logger.warn(`ISP: ${details.org}`);
            }
        } catch (error: any) {
            Logger.error(`Error fetching IP info: ${error.message}`);
        }
    }
}
