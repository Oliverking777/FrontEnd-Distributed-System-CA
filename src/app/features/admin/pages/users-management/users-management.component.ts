import { ConfirmDialogComponent } from './../../../../shared/confirm-dialog/confirm-dialog.component';
import { Component, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatDialog } from '@angular/material/dialog';
import { SharedModule } from '../../../../shared/shared.module';
import { AdminService } from '../../../../core/services/admin.service';
import { NotificationService } from '../../../../core/services/notification.service';
import { UserListItemResponse } from '../../../../core/models/user.model';
import { debounceTime, distinctUntilChanged } from 'rxjs/operators';

@Component({
  selector: 'app-users-management',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, SharedModule, MatTableModule, MatPaginatorModule],
  templateUrl: './users-management.component.html',
  styleUrls: ['./users-management.component.css']
})
export class UsersManagementComponent implements OnInit {
  @ViewChild(MatPaginator) paginator!: MatPaginator;

  displayedColumns = ['id', 'username', 'email', 'role', 'storage', 'files', 'status', 'actions'];
  dataSource = new MatTableDataSource<UserListItemResponse>([]);

  searchControl = new FormControl('');
  isLoading = false;
  totalElements = 0;

  constructor(
    private adminService: AdminService,
    private notificationService: NotificationService,
    private dialog: MatDialog
  ) {}

  ngOnInit(): void {
    this.loadUsers();
    this.setupSearch();
  }

  setupSearch(): void {
    this.searchControl.valueChanges
      .pipe(debounceTime(300), distinctUntilChanged())
      .subscribe(() => this.loadUsers());
  }

  loadUsers(): void {
    this.isLoading = true;
    const page = this.paginator?.pageIndex || 0;
    const size = this.paginator?.pageSize || 20;

    this.adminService.getAllUsers(page, size).subscribe({
      next: (response) => {
        this.dataSource.data = response.content;
        this.totalElements = response.totalElements;
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Failed to load users:', error);
        this.notificationService.error('Failed to load users');
        this.isLoading = false;
      }
    });
  }

  onPageChange(): void {
    this.loadUsers();
  }

  onToggleStatus(user: UserListItemResponse): void {
    const action = user.isActive ? 'deactivate' : 'activate';
    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      data: {
        title: `${action.charAt(0).toUpperCase() + action.slice(1)} User`,
        message: `Are you sure you want to ${action} user "${user.username}"?`,
        confirmText: action.charAt(0).toUpperCase() + action.slice(1),
        confirmColor: user.isActive ? 'warn' : 'primary'
      }
    });

    dialogRef.afterClosed().subscribe(confirmed => {
      if (confirmed) {
        this.adminService.updateUserStatus(user.id, { isActive: !user.isActive }).subscribe({
          next: () => {
            this.notificationService.success(`User ${action}d successfully`);
            this.loadUsers();
          },
          error: () => this.notificationService.error(`Failed to ${action} user`)
        });
      }
    });
  }

  onDeleteUser(user: UserListItemResponse): void {
    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      data: {
        title: 'Delete User',
        message: `Are you sure you want to delete user "${user.username}"? All their files will be deleted.`,
        confirmText: 'Delete',
        confirmColor: 'warn'
      }
    });

    dialogRef.afterClosed().subscribe(confirmed => {
      if (confirmed) {
        this.adminService.deleteUser(user.id).subscribe({
          next: () => {
            this.notificationService.success('User deleted successfully');
            this.loadUsers();
          },
          error: () => this.notificationService.error('Failed to delete user')
        });
      }
    });
  }

  getRoleBadgeColor(role: string): string {
    return role === 'ADMIN' ? 'warn' : 'primary';
  }

  getStatusColor(isActive: boolean): string {
    return isActive ? '#4caf50' : '#f44336';
  }
}
