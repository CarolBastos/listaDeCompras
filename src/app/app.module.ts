import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { providePrimeNG } from 'primeng/config';
import Aura from '@primeng/themes/aura';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { CheckboxModule } from 'primeng/checkbox';
import { InputTextModule } from 'primeng/inputtext';
import { TagModule } from 'primeng/tag';

import { environment } from '../environments/environment.generated';
import { AppComponent } from './app.component';
import { InputComponent } from './components/input/input.component';
import { ItemComponent } from './components/item/item.component';

@NgModule({
  declarations: [AppComponent, InputComponent, ItemComponent],
  imports: [
    BrowserModule,
    FormsModule,
    ButtonModule,
    CardModule,
    CheckboxModule,
    InputTextModule,
    TagModule,
  ],
  providers: [
    provideAnimationsAsync(),
    providePrimeNG({
      license: environment.primeUiLicense,
      theme: {
        preset: Aura,
        options: { darkModeSelector: false },
      },
    }),
  ],
  bootstrap: [AppComponent],
})
export class AppModule {}
