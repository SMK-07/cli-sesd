import axios from 'axios';

export class IPService {
    async getPublicIP(): Promise<string> {
        const response = await axios.get('https://api.ipify.org?format=json');
        return response.data.ip;
    }

    async getIPDetails(ip: string): Promise<any> {
        const response = await axios.get(`https://ipapi.co/${ip}/json/`);
        return response.data;
    }
}
