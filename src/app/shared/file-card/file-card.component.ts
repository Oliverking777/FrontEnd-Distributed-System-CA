import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatChipsModule } from '@angular/material/chips';
import { MatTooltipModule } from '@angular/material/tooltip';
import { FileListItemResponse } from '../../core/models/file.model';
import { FileService } from '../../core/services/file.service';
import { TruncatePipe } from '../../shared/pipes/truncate.pipe';
import { TimeAgoPipe } from '../pipes/time-ago.pipe';

/**
 * File Card Component
 * Displays file information in a card format
 */
@Component({
  selector: 'app-file-card',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatIconModule,
    MatButtonModule,
    MatChipsModule,
    MatTooltipModule,
    TruncatePipe,
    TimeAgoPipe
  ],
  templateUrl: './file-card.component.html',
  styleUrl: './file-card.component.css'
})
export class FileCardComponent {
  @Input() file!: FileListItemResponse;
  @Input() showActions: boolean = true;
  @Input() showOwner: boolean = false;

  @Output() download = new EventEmitter<FileListItemResponse>();
  @Output() delete = new EventEmitter<FileListItemResponse>();
  @Output() view = new EventEmitter<FileListItemResponse>();
  @Output() rename = new EventEmitter<FileListItemResponse>();

  constructor(private fileService: FileService) {}

  /**
   * Get file icon based on content type
   */
  getFileIcon(): string {
    return this.fileService.getFileIcon(this.file.contentType);
  }

  /**
   * Get file color based on content type
   */
  getFileColor(): string {
    return this.fileService.getFileColor(this.file.contentType);
  }

  /**
   * Get status color
   */
  getStatusColor(): string {
    switch (this.file.status) {
      case 'ACTIVE':
        return '#4caf50';
      case 'UPLOADING':
        return '#2196f3';
      case 'DELETED':
        return '#f44336';
      case 'CORRUPTED':
        return '#ff5722';
      default:
        return '#9e9e9e';
    }
  }

  /**
   * Handle download
   */
  onDownload(event: Event): void {
    event.stopPropagation();
    this.download.emit(this.file);
  }

  /**
   * Handle delete
   */
  onDelete(event: Event): void {
    event.stopPropagation();
    this.delete.emit(this.file);
  }

  /**
   * Handle view details
   */
  onView(): void {
    this.view.emit(this.file);
  }

  /**
   * Handle rename
   */
  onRename(event: Event): void {
    event.stopPropagation();
    this.rename.emit(this.file);
  }
}
