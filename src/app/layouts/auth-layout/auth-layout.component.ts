// src/app/layouts/auth-layout/auth-layout.component.ts

import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';

/**
 * Auth Layout Component
 * Layout for authentication pages (login, register, forgot password)
 * Features: Centered card design with app branding
 */
@Component({
  selector: 'app-auth-layout',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatCardModule,
    MatIconModule
  ],
  templateUrl: './auth-layout.component.html',
  styleUrls: ['./auth-layout.component.scss']
})
export class AuthLayoutComponent {
  appName = 'Distributed Cloud Storage';
  currentYear = new Date().getFullYear();
}
