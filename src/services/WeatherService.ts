import axios from 'axios';

export class WeatherService {
    private readonly apiKey: string;
    private readonly baseUrl = 'https://api.openweathermap.org/data/2.5/weather';

    constructor(apiKey: string) {
        this.apiKey = apiKey;
    }

    async getWeather(city: string): Promise<any> {
        const response = await axios.get(this.baseUrl, {
            params: {
                q: city,
                appid: this.apiKey,
                units: 'metric'
            }
        });
        return response.data;
    }
}
