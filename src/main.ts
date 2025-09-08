import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { UserDetailsForm } from './app/user-details-form/user-details-form.component';

bootstrapApplication(UserDetailsForm, appConfig)
  .catch((err) => console.error(err));
