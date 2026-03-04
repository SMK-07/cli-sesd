import axios, { AxiosRequestConfig } from 'axios';

export class ApiService {
    async get(url: string, config?: AxiosRequestConfig): Promise<any> {
        const response = await axios.get(url, config);
        return response.data;
    }
}
