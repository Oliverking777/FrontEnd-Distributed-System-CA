
import { Routes } from '@angular/router';
import { AuthGuard } from './core/guards/auth.guard';
import { AdminGuard } from './core/guards/admin.guard';

// Layouts
import { PublicLayoutComponent } from './layouts/public-layout/public-layout.component';
import { AuthLayoutComponent } from './layouts/auth-layout/auth-layout.component';
import { UserLayoutComponent } from './layouts/user-layout/user-layout.component';
import { AdminLayoutComponent } from './layouts/admin-layout/admin-layout.component';

/**
 * Application Routes
 * Configures lazy-loaded feature modules with layouts and guards
 */
export const routes: Routes = [
  // Default redirect
  {
    path: '',
    redirectTo: '/home',
    pathMatch: 'full'
  },

  // ==================== Public Routes (with Public Layout) ====================
  {
    path: '',
    component: PublicLayoutComponent,
    children: [
      {
        path: 'home',
        loadComponent: () =>
          import('./features/public/pages/home/home.component').then(m => m.HomeComponent)
      },
      {
        path: 'about',
        loadComponent: () =>
          import('./features/public/pages/about/about.component').then(m => m.AboutComponent)
      }
    ]
  },

  // ==================== Auth Routes (with Auth Layout) ====================
  {
    path: 'auth',
    component: AuthLayoutComponent,
    children: [
      {
        path: 'login',
        loadComponent: () =>
          import('./features/auth/pages/login/login.component').then(m => m.LoginComponent)
      },
      {
        path: 'register',
        loadComponent: () =>
          import('./features/auth/pages/register/register.component').then(m => m.RegisterComponent)
      },
      {
        path: 'forgot-password',
        loadComponent: () =>
          import('./features/auth/pages/forgot-password/forgot-password.component').then(m => m.ForgotPasswordComponent)
      }
    ]
  },

  // ==================== User Dashboard Routes (Protected, with User Layout) ====================
  {
    path: 'dashboard',
    component: UserLayoutComponent,
    canActivate: [AuthGuard],
    children: [
      {
        path: '',
        loadComponent: () =>
          import('./features/dashboard/pages/overview/overview.component').then(m => m.OverviewComponent)
      },
      {
        path: 'files',
        loadComponent: () =>
          import('./features/dashboard/pages/my-files/my-files.component').then(m => m.MyFilesComponent)
      },
      {
        path: 'upload',
        loadComponent: () =>
          import('./features/dashboard/pages/upload/upload.component').then(m => m.UploadComponent)
      },
      {
        path: 'profile',
        loadComponent: () =>
          import('./features/dashboard/pages/profile/profile.component').then(m => m.ProfileComponent)
      },
      {
        path: 'settings',
        loadComponent: () =>
          import('./features/dashboard/pages/settings/settings.component').then(m => m.SettingsComponent)
      }
    ]
  },

  // ==================== Admin Routes (Protected + Admin Only, with Admin Layout) ====================
  {
    path: 'admin',
    component: AdminLayoutComponent,
    canActivate: [AuthGuard, AdminGuard],
    children: [
      {
        path: '',
        loadComponent: () =>
          import('./features/admin/pages/admin-dashboard/admin-dashboard.component').then(m => m.AdminDashboardComponent)
      },
      {
        path: 'users',
        loadComponent: () =>
          import('./features/admin/pages/users-management/users-management.component').then(m => m.UsersManagementComponent)
      },
      {
        path: 'files',
        loadComponent: () =>
          import('./features/admin/pages/files-management/files-management.component').then(m => m.FilesManagementComponent)
      },
      {
        path: 'nodes',
        loadComponent: () =>
          import('./features/admin/pages/nodes-management/nodes-management.component').then(m => m.NodesManagementComponent)
      },
      /**{
        path: 'stats',
        loadComponent: () =>
          import('./features/admin/pages/system-stats/system-stats.component').then(m => m.SystemStatsComponent)
      },
      {
        path: 'reports',
        loadComponent: () =>
          import('./features/admin/pages/reports/reports.component').then(m => m.ReportsComponent)
      }**/
    ]
  },

  // ==================== 404 Not Found ====================
  {
    path: '**',
    component: PublicLayoutComponent,
    children: [
      {
        path: '',
        loadComponent: () =>
          import('./features/public/pages/not-found/not-found.component').then(m => m.NotFoundComponent)
      }
    ]
  }
];
