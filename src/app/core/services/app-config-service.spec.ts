import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';

import { AppConfig, AppConfigService } from './app-config-service';

describe('AppConfigService', () => {
  let service: AppConfigService;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(AppConfigService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should load the configuration over HTTP', () => {
    let result: AppConfig | undefined;
    service.loadConfiguration().subscribe((config) => (result = config));

    http.expectOne('config.json').flush({ apiUrl: 'https://api.test' });

    expect(result).toEqual({ apiUrl: 'https://api.test' });
    expect(service.apiUrl).toBe('https://api.test');
  });

  it('should fail when apiUrl is missing', () => {
    let error: Error | undefined;
    service.loadConfiguration().subscribe({ error: (err) => (error = err) });

    http.expectOne('config.json').flush({});

    expect(error?.message).toContain('apiUrl');
  });

  it('should fail when the request does not respond in time', () => {
    vi.useFakeTimers();
    try {
      let error: Error | undefined;
      service.loadConfiguration().subscribe({ error: (err) => (error = err) });
      const request = http.expectOne('config.json');

      vi.advanceTimersByTime(10_000);

      expect(error?.name).toBe('TimeoutError');
      expect(request.cancelled).toBe(true);
    } finally {
      vi.useRealTimers();
    }
  });
});
