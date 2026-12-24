import { Service } from '@angular/core';

@Service()
export class AppConfigService {
    private config: any;
    constructor() {
        this.config = {};
    }
    loadConfiguration(){
        this.config = { apiUrl: 'https://api.example.com' };
    }
}
