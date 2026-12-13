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
      license: 'eyJpZCI6ImRiYTk0YmUzLWJjNTItNGY1MS04NTM5LTQ2MjI4M2E4YWZkMyIsInByb2R1Y3QiOiJwcmltZXVpIiwidGllciI6ImNvbW11bml0eSIsInR5cGUiOiJkZXYiLCJpYXQiOjE3OTcxOTk5NzYsImV4cCI6MTgyODczNTk3Nn0.ACLI4NMF-xBda8RmvDUv-UNZnLUWayaaxIafNBVRrhZe0c-jbCEx9sISLearHDR6xMH2IjXcTXFtWQIQM9rQCg',
      theme: {
        preset: Aura,
        options: { darkModeSelector: false },
      },
    }),
  ],
  bootstrap: [AppComponent],
})
export class AppModule {}
