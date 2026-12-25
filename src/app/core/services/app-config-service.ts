import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { map, Observable, tap, timeout } from 'rxjs';

const CONFIG_TIMEOUT_MS = 10_000;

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
    return this.http.get<unknown>('config.json').pipe(
      timeout(CONFIG_TIMEOUT_MS),
      map(parseConfig),
      tap((config) => (this.config = config)),
    );
  }
}

function parseConfig(value: unknown): AppConfig {
  const apiUrl = (value as Partial<AppConfig> | null)?.apiUrl;
  if (typeof apiUrl !== 'string' || !apiUrl) {
    throw new Error('Invalid config.json: "apiUrl" must be a non-empty string.');
  }
  return { apiUrl };
}
