import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { provideHttpClient }  from '@angular/common/http';
import { App } from './app/app';
import 'zone.js';
import { importProvidersFrom, NgZone } from '@angular/core';
import { FormsModule } from '@angular/forms';

bootstrapApplication(App, appConfig)
  .catch((err) => console.error(err));



bootstrapApplication(App, {
  providers: [
    provideHttpClient() 
  ]
});