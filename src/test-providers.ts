import {provideZoneChangeDetection} from '@angular/core';

// The app runs on zone.js, so the tests do too.
export default [provideZoneChangeDetection()];
