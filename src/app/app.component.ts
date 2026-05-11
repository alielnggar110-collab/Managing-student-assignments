import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SpinnerComponent } from './shared/components/spiner/spiner.component';
import { ToastComponent } from './shared/components/spiner/toast/tosast.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, SpinnerComponent, ToastComponent],
  template: `
    <app-spinner />
    <app-toast />
    <router-outlet />
  `,
})
export class AppComponent {}