// src/app/features/auth/pages/forgot-password/forgot-password.component.ts

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { AuthService } from '../../../../core/services/auth.service';
import { NotificationService } from '../../../../core/services/notification.service';
import { PasswordResetRequest } from '../../../../core/models/auth.model';

/**
 * Forgot Password Component
 * Password reset request page
 */
@Component({
  selector: 'app-forgot-password',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatProgressSpinnerModule
  ],
  templateUrl: './forgot-password.component.html',
  styleUrls: ['./forgot-password.component.scss']
})
export class ForgotPasswordComponent implements OnInit {
  forgotPasswordForm!: FormGroup;
  isLoading = false;
  emailSent = false;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private notificationService: NotificationService,
    private router: Router
  ) {}

  ngOnInit(): void {
    // Initialize form
    this.forgotPasswordForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]]
    });
  }

  /**
   * Handle form submission
   */
  onSubmit(): void {
    if (this.forgotPasswordForm.invalid) {
      this.forgotPasswordForm.markAllAsTouched();
      return;
    }

    this.isLoading = true;

    const request: PasswordResetRequest = {
      email: this.forgotPasswordForm.value.email
    };

    this.authService.forgotPassword(request).subscribe({
      next: (response) => {
        this.emailSent = true;
        this.notificationService.success(
          'Password reset instructions have been sent to your email.'
        );
      },
      error: (error) => {
        this.isLoading = false;
        // Don't reveal if email exists or not for security
        this.emailSent = true;
        this.notificationService.info(
          'If an account exists with this email, you will receive password reset instructions.'
        );
      },
      complete: () => {
        this.isLoading = false;
      }
    });
  }

  /**
   * Navigate back to login
   */
  backToLogin(): void {
    this.router.navigate(['/auth/login']);
  }

  /**
   * Get form field error message
   */
  getErrorMessage(): string {
    const control = this.forgotPasswordForm.get('email');

    if (control?.hasError('required')) {
      return 'Email is required';
    }

    if (control?.hasError('email')) {
      return 'Please enter a valid email address';
    }

    return '';
  }
}
