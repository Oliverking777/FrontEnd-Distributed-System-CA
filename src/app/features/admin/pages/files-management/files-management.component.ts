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
import { FileListItemResponse } from '../../../../core/models/file.model';
import { debounceTime, distinctUntilChanged } from 'rxjs/operators';
import { TimeAgoPipe } from '../../../../shared/pipes/time-ago.pipe';
import { TruncatePipe } from '../../../../shared/pipes/truncate.pipe';

@Component({
  selector: 'app-files-management',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, SharedModule, MatTableModule, MatPaginatorModule,TruncatePipe,TimeAgoPipe],
  templateUrl: './files-management.component.html',
  styleUrls: ['./files-management.component.css']
})
export class FilesManagementComponent implements OnInit {
  @ViewChild(MatPaginator) paginator!: MatPaginator;

  displayedColumns = ['fileName', 'owner', 'size', 'type', 'status', 'uploaded', 'actions'];
  dataSource = new MatTableDataSource<FileListItemResponse>([]);

  searchControl = new FormControl('');
  isLoading = false;
  totalElements = 0;

  constructor(
    private adminService: AdminService,
    private notificationService: NotificationService,
    private dialog: MatDialog
  ) {}

  ngOnInit(): void {
    this.loadFiles();
    this.setupSearch();
  }

  setupSearch(): void {
    this.searchControl.valueChanges
      .pipe(debounceTime(300), distinctUntilChanged())
      .subscribe(() => this.loadFiles());
  }

  loadFiles(): void {
    this.isLoading = true;
    const page = this.paginator?.pageIndex || 0;
    const size = this.paginator?.pageSize || 20;

    this.adminService.getAllFiles(page, size).subscribe({
      next: (response) => {
        this.dataSource.data = response.content;
        this.totalElements = response.totalElements;
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Failed to load files:', error);
        this.notificationService.error('Failed to load files');
        this.isLoading = false;
      }
    });
  }

  onPageChange(): void {
    this.loadFiles();
  }

  onDeleteFile(file: FileListItemResponse): void {
    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      data: {
        title: 'Delete File',
        message: `Are you sure you want to delete "${file.fileName}"?`,
        confirmText: 'Delete',
        confirmColor: 'warn'
      }
    });

    dialogRef.afterClosed().subscribe(confirmed => {
      if (confirmed) {
        this.adminService.deleteFile(file.id).subscribe({
          next: () => {
            this.notificationService.success('File deleted successfully');
            this.loadFiles();
          },
          error: () => this.notificationService.error('Failed to delete file')
        });
      }
    });
  }

  getStatusColor(status: string): string {
    switch (status) {
      case 'ACTIVE': return '#4caf50';
      case 'UPLOADING': return '#2196f3';
      case 'DELETED': return '#f44336';
      default: return '#9e9e9e';
    }
  }
}
