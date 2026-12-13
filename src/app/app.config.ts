import {
  ApplicationConfig,
  provideAppInitializer,
  provideZonelessChangeDetection,
} from '@angular/core';
import { waitForStylesheet } from './lib/misc/stylesheet/wait-for-stylesheet';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZonelessChangeDetection(),
    provideAppInitializer(waitForStylesheet),
  ],
};
