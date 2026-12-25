import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Observable, tap } from 'rxjs';

export interface AppConfig {
  apiUrl: string;
}

@Service()
export class AppConfigService {
  private readonly http = inject(HttpClient);
  private config: AppConfig = { apiUrl: '' };

  get apiUrl(): string {
    return this.config.apiUrl;
  }

  loadConfiguration(): Observable<AppConfig> {
    return this.http
      .get<AppConfig>('config.json')
      .pipe(tap((config) => (this.config = config)));
  }
}
