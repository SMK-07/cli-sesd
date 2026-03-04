import { BaseCommand } from "./BaseCommand";
import { ApiService } from "../services/ApiService";
import { Logger } from "../utils/Logger";

export class WeatherCommand extends BaseCommand {
    private api = new ApiService();
    private city: string;
    private options: any;

    constructor(city: string, options: any) {
        super();
        this.city = city;
        this.options = options;
    }

    async execute(): Promise<void> {
        const apiKey = process.env.OPENWEATHER_API_KEY;
        if (!apiKey) {
            Logger.error('Error: OPENWEATHER_API_KEY environment variable is missing.');
            Logger.info('Please set it using: export OPENWEATHER_API_KEY=your_key');
            return;
        }

        try {
            const data = await this.api.get('https://api.openweathermap.org/data/2.5/weather', {
                params: {
                    q: this.city,
                    appid: apiKey,
                    units: 'metric'
                }
            });

            if (this.options.json) {
                console.log(JSON.stringify(data, null, 2));
            } else {
                Logger.info(`Weather in ${data.name}, ${data.sys.country}:`);
                Logger.warn(`Description: ${data.weather[0].description}`);
                Logger.warn(`Temperature: ${data.main.temp}°C`);
                Logger.warn(`Humidity: ${data.main.humidity}%`);
            }
        } catch (error: any) {
            Logger.error(`Error fetching weather: ${error.response?.data?.message || error.message}`);
        }
    }
}
