import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, NavigationEnd, ActivatedRoute } from '@angular/router';
import { filter, distinctUntilChanged } from 'rxjs/operators';

export interface Breadcrumb {
  label: string;
  url: string;
}

/**
 * Breadcrumb Component
 * Automatically generates breadcrumbs based on current route
 */
@Component({
  selector: 'app-breadcrumb',
  standalone: true,
  imports: [
    CommonModule
  ],
  templateUrl: './breadcrumb.component.html',
  styleUrl: './breadcrumb.component.css'
})
export class BreadcrumbComponent implements OnInit {
  breadcrumbs: Breadcrumb[] = [];

  // SVG icon paths
  icons = {
    home: 'M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z',
    chevronRight: 'M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z'
  };

  // Route label mapping
  private readonly routeLabels: { [key: string]: string } = {
    dashboard: 'Dashboard',
    files: 'My Files',
    upload: 'Upload',
    profile: 'Profile',
    settings: 'Settings',
    admin: 'Admin Panel',
    users: 'Users',
    nodes: 'Nodes',
    stats: 'Statistics',
    reports: 'Reports',
    home: 'Home',
    about: 'About',
    auth: 'Authentication',
    login: 'Login',
    register: 'Register',
    'forgot-password': 'Forgot Password'
  };

  constructor(
    private router: Router,
    private activatedRoute: ActivatedRoute
  ) {}

  ngOnInit(): void {
    // Listen to route changes
    this.router.events
      .pipe(
        filter(event => event instanceof NavigationEnd),
        distinctUntilChanged()
      )
      .subscribe(() => {
        this.breadcrumbs = this.buildBreadcrumbs(this.activatedRoute.root);
      });

    // Initial breadcrumb
    this.breadcrumbs = this.buildBreadcrumbs(this.activatedRoute.root);
  }

  /**
   * Build breadcrumbs from route
   */
  private buildBreadcrumbs(
    route: ActivatedRoute,
    url: string = '',
    breadcrumbs: Breadcrumb[] = []
  ): Breadcrumb[] {
    // Get child routes
    const children: ActivatedRoute[] = route.children;

    // No children - return current breadcrumbs
    if (children.length === 0) {
      return breadcrumbs;
    }

    // Process each child route
    for (const child of children) {
      // Get route path
      const routeURL: string = child.snapshot.url
        .map(segment => segment.path)
        .join('/');

      // Skip empty paths
      if (routeURL !== '') {
        url += `/${routeURL}`;

        // Get label from mapping or use route path
        const label = this.routeLabels[routeURL] || this.formatLabel(routeURL);

        // Add breadcrumb
        breadcrumbs.push({
          label,
          url
        });
      }

      // Recursive call for children
      return this.buildBreadcrumbs(child, url, breadcrumbs);
    }

    return breadcrumbs;
  }

  /**
   * Format label from route path
   */
  private formatLabel(path: string): string {
    return path
      .split('-')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  }

  /**
   * Navigate to breadcrumb
   */
  navigateTo(url: string): void {
    this.router.navigate([url]);
  }

  getIconPath(iconName: string): string {
    return this.icons[iconName as keyof typeof this.icons] || '';
  }
}
