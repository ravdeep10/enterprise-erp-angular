import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';
import { showStartupError } from './app/core/startup-error';

bootstrapApplication(App, appConfig).catch((err) => {
  console.error(err);
  showStartupError(document.querySelector('app-root') ?? document.body, () => location.reload());
});
