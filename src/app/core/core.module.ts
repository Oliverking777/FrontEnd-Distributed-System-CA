// src/app/core/core.module.ts

import { NgModule, Optional, SkipSelf } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HTTP_INTERCEPTORS } from '@angular/common/http';

// Interceptors
import { JwtInterceptor } from './interceptors/jwt.interceptor';
import { ErrorInterceptor } from './interceptors/error.interceptor';
import { LoadingInterceptor } from './interceptors/loading.interceptor';

// Guards
import { AuthGuard } from './guards/auth.guard';
import { AdminGuard } from './guards/admin.guard';

// Services
import { AuthService } from './services/auth.service';
import { TokenService } from './services/token.service';
import { FileService } from './services/file.service';
import { UserService } from './services/user.service';
import { AdminService } from './services/admin.service';
import { NodeService } from './services/node.service';
import { NotificationService } from './services/notification.service';
import { LoadingService } from './services/loading.service';

/**
 * Core Module
 * Contains singleton services, guards, and interceptors
 * Should be imported ONLY in AppModule
 */
@NgModule({
  imports: [CommonModule],
  providers: [
    // Guards
    AuthGuard,
    AdminGuard,

    // Services (Singleton)
    AuthService,
    TokenService,
    FileService,
    UserService,
    AdminService,
    NodeService,
    NotificationService,
    LoadingService,

    // HTTP Interceptors (order matters!)
    {
      provide: HTTP_INTERCEPTORS,
      useClass: JwtInterceptor,
      multi: true
    },
    {
      provide: HTTP_INTERCEPTORS,
      useClass: LoadingInterceptor,
      multi: true
    },
    {
      provide: HTTP_INTERCEPTORS,
      useClass: ErrorInterceptor,
      multi: true
    }
  ]
})
export class CoreModule {
  /**
   * Prevent CoreModule from being imported multiple times
   */
  constructor(@Optional() @SkipSelf() parentModule: CoreModule) {
    if (parentModule) {
      throw new Error(
        'CoreModule is already loaded. Import it ONLY in AppModule.'
      );
    }
  }
}
