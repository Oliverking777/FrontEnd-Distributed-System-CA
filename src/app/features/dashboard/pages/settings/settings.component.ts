import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
import { SharedModule } from '../../../../shared/shared.module';
import { UserService } from '../../../../core/services/user.service';
import { AuthService } from '../../../../core/services/auth.service';
import { NotificationService } from '../../../../core/services/notification.service';
import { UserProfileResponse, UserUpdateRequest } from '../../../../core/models/user.model';
import { PasswordChangeRequest } from '../../../../core/models/auth.model';
import { ConfirmDialogComponent } from '../../../../shared/confirm-dialog/confirm-dialog.component';

/**
 * Settings Component
 * Account settings and preferences
 */
@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, SharedModule],
  templateUrl: './settings.component.html',
  styleUrls: ['./settings.component.css']
})
export class SettingsComponent implements OnInit {
  userProfile?: UserProfileResponse;

  accountForm!: FormGroup;
  passwordForm!: FormGroup;

  isUpdatingAccount = false;
  isChangingPassword = false;

  hideCurrentPassword = true;
  hideNewPassword = true;
  hideConfirmPassword = true;

  constructor(
    private fb: FormBuilder,
    private userService: UserService,
    private authService: AuthService,
    private notificationService: NotificationService,
    private dialog: MatDialog,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.initializeForms();
    this.loadUserProfile();
  }

  initializeForms(): void {
    // Account Form
    this.accountForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]]
    });

    // Password Form
    this.passwordForm = this.fb.group({
      currentPassword: ['', [Validators.required, Validators.minLength(6)]],
      newPassword: ['', [
        Validators.required,
        Validators.minLength(6),
        Validators.pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/)
      ]],
      confirmPassword: ['', [Validators.required]]
    }, {
      validators: this.passwordMatchValidator
    });
  }

  passwordMatchValidator(group: FormGroup): { [key: string]: boolean } | null {
    const newPassword = group.get('newPassword');
    const confirmPassword = group.get('confirmPassword');

    if (!newPassword || !confirmPassword) {
      return null;
    }

    return newPassword.value === confirmPassword.value ? null : { passwordMismatch: true };
  }

  loadUserProfile(): void {
    this.userService.getProfile().subscribe({
      next: (profile) => {
        this.userProfile = profile;
        this.accountForm.patchValue({
          email: profile.email
        });
      },
      error: (error) => {
        console.error('Failed to load user profile:', error);
        this.notificationService.error('Failed to load profile');
      }
    });
  }

  onUpdateAccount(): void {
    if (this.accountForm.invalid) {
      this.accountForm.markAllAsTouched();
      return;
    }

    this.isUpdatingAccount = true;

    const updateRequest: UserUpdateRequest = {
      email: this.accountForm.value.email
    };

    this.userService.updateProfile(updateRequest).subscribe({
      next: (profile) => {
        this.userProfile = profile;
        this.notificationService.success('Account updated successfully');
        this.isUpdatingAccount = false;
      },
      error: (error) => {
        console.error('Failed to update account:', error);
        this.notificationService.error(
          error?.error?.message || 'Failed to update account'
        );
        this.isUpdatingAccount = false;
      }
    });
  }

  onChangePassword(): void {
    if (this.passwordForm.invalid) {
      this.passwordForm.markAllAsTouched();
      return;
    }

    this.isChangingPassword = true;

    const changePasswordRequest: PasswordChangeRequest = {
      currentPassword: this.passwordForm.value.currentPassword,
      newPassword: this.passwordForm.value.newPassword,
      confirmPassword: this.passwordForm.value.confirmPassword
    };

    this.authService.changePassword(changePasswordRequest).subscribe({
      next: () => {
        this.notificationService.success('Password changed successfully');
        this.passwordForm.reset();
        this.isChangingPassword = false;
      },
      error: (error) => {
        console.error('Failed to change password:', error);
        this.notificationService.error(
          error?.error?.message || 'Failed to change password'
        );
        this.isChangingPassword = false;
      }
    });
  }

  onDeactivateAccount(): void {
    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      data: {
        title: 'Deactivate Account',
        message: 'Are you sure you want to deactivate your account? This action cannot be undone and all your files will be deleted.',
        confirmText: 'Deactivate',
        confirmColor: 'warn'
      }
    });

    dialogRef.afterClosed().subscribe(confirmed => {
      if (confirmed) {
        this.deactivateAccount();
      }
    });
  }

  private deactivateAccount(): void {
    this.userService.deactivateAccount().subscribe({
      next: () => {
        this.notificationService.success('Account deactivated successfully');
        this.authService.logout();
      },
      error: (error) => {
        console.error('Failed to deactivate account:', error);
        this.notificationService.error('Failed to deactivate account');
      }
    });
  }

  getFormError(form: FormGroup, fieldName: string): string {
    const control = form.get(fieldName);

    if (control?.hasError('required')) {
      return 'This field is required';
    }

    if (control?.hasError('email')) {
      return 'Please enter a valid email';
    }

    if (control?.hasError('minlength')) {
      return `Minimum length is ${control.errors?.['minlength'].requiredLength}`;
    }

    if (control?.hasError('pattern')) {
      return 'Password must contain uppercase, lowercase, and number';
    }

    if (fieldName === 'confirmPassword' && form.hasError('passwordMismatch')) {
      return 'Passwords do not match';
    }

    return '';
  }
}
