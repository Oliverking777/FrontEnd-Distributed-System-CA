import { Component, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { LoadingSpinner } from './shared/loading-spinner/loading-spinner.component';
import { LoadingService } from './core/services/loading.service';

@Component({
  selector: 'app-root',
  imports: [
    CommonModule,
    RouterOutlet,
    LoadingSpinner
  ],
  template: `
    <!-- Global Loading Spinner -->
    @if (loading$ | async) {
      <app-loading-spinner />
    }
    <!-- Router Outlet for Page Content -->
    <router-outlet />
  `,
  styles: [`
    :host {
      display: block;
      width: 100%;
      height: 100%;
    }
  `]
})
export class App implements OnInit {
  loading$;

  constructor(private loadingService: LoadingService) {
    this.loading$ = this.loadingService.loading$;
  }

  ngOnInit(): void {
    console.log('🚀 Distributed Cloud Storage App Initialized');
  }
}
