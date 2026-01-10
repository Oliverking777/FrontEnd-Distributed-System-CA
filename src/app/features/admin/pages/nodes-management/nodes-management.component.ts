import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { SharedModule } from '../../../../shared/shared.module';
import { TimeAgoPipe } from '../../../../shared/pipes/time-ago.pipe';
import { NodeService } from '../../../../core/services/node.service';
import { NotificationService } from '../../../../core/services/notification.service';
import { NodeListItemResponse } from '../../../../core/models/node.model';
import { ConfirmDialogComponent } from '../../../../shared/confirm-dialog/confirm-dialog.component';
import { debounceTime, distinctUntilChanged } from 'rxjs/operators';

/**
 * Nodes Management Component
 * Manage all storage nodes
 */
@Component({
  selector: 'app-nodes-management',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, SharedModule, TimeAgoPipe],
  templateUrl: './nodes-management.component.html',
  styleUrls: ['./nodes-management.component.css']
})
export class NodesManagementComponent implements OnInit {
  nodes: NodeListItemResponse[] = [];
  filteredNodes: NodeListItemResponse[] = [];
  isLoading = true;
  searchControl = new FormControl('');
  selectedStatus = 'ALL';

  statusOptions = ['ALL', 'ONLINE', 'OFFLINE', 'MAINTENANCE', 'DEGRADED'];

  // SVG icon paths
  icons = {
    search: 'M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z',
    dns: 'M20 13H4c-.55 0-1 .45-1 1v6c0 .55.45 1 1 1h16c.55 0 1-.45 1-1v-6c0-.55-.45-1-1-1zM7 19c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zM20 3H4c-.55 0-1 .45-1 1v6c0 .55.45 1 1 1h16c.55 0 1-.45 1-1V4c0-.55-.45-1-1-1zM7 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2z',
    storage: 'M2 20h20v-4H2v4zm2-3h2v2H4v-2zM2 4v4h20V4H2zm4 3H4V5h2v2zm-4 7h20v-4H2v4zm2-3h2v2H4v-2z',
    file: 'M6 2c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6H6zm7 7V3.5L18.5 9H13z',
    viewModule: 'M4 11h5V5H4v6zm0 7h5v-6H4v6zm6 0h5v-6h-5v6zm6 0h5v-6h-5v6zm-6-7h5V5h-5v6zm6-6v6h5V5h-5z',
    checkCircle: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z',
    error: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z',
    favorite: 'M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z',
    visibility: 'M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z',
    delete: 'M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z',
    analytics: 'M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zM9 17H7v-7h2v7zm4 0h-2V7h2v10zm4 0h-2v-4h2v4z'
  };

  get onlineNodesCount(): number {
    return this.nodes.filter(n => n.status === 'ONLINE').length;
  }

  get totalFilesCount(): number {
    return this.nodes.reduce((sum, n) => sum + n.totalFiles, 0);
  }

  get totalChunksCount(): number {
    return this.nodes.reduce((sum, n) => sum + n.totalChunks, 0);
  }

  constructor(
    private nodeService: NodeService,
    private notificationService: NotificationService,
    private dialog: MatDialog
  ) {}

  ngOnInit(): void {
    this.loadNodes();
    this.setupSearch();
  }

  setupSearch(): void {
    this.searchControl.valueChanges
      .pipe(debounceTime(300), distinctUntilChanged())
      .subscribe(() => this.filterNodes());
  }

  loadNodes(): void {
    this.isLoading = true;
    this.nodeService.getAllNodes(0, 100).subscribe({
      next: (response) => {
        this.nodes = response.content;
        this.filteredNodes = this.nodes;
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Failed to load nodes:', error);
        this.notificationService.error('Failed to load storage nodes');
        this.isLoading = false;
      }
    });
  }

  filterNodes(): void {
    const searchTerm = this.searchControl.value?.toLowerCase() || '';

    this.filteredNodes = this.nodes.filter(node => {
      const matchesSearch = node.nodeName.toLowerCase().includes(searchTerm) ||
                           node.nodeId.toLowerCase().includes(searchTerm);
      const matchesStatus = this.selectedStatus === 'ALL' || node.status === this.selectedStatus;

      return matchesSearch && matchesStatus;
    });
  }

  onStatusFilterChange(): void {
    this.filterNodes();
  }

  onDeleteNode(node: NodeListItemResponse): void {
    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      data: {
        title: 'Delete Storage Node',
        message: `Are you sure you want to delete node "${node.nodeName}"? All files on this node will be affected.`,
        confirmText: 'Delete',
        confirmColor: 'warn'
      }
    });

    dialogRef.afterClosed().subscribe(confirmed => {
      if (confirmed) {
        this.nodeService.deleteNode(node.id).subscribe({
          next: () => {
            this.notificationService.success('Node deleted successfully');
            this.loadNodes();
          },
          error: (error) => {
            console.error('Failed to delete node:', error);
            this.notificationService.error('Failed to delete node');
          }
        });
      }
    });
  }

  getNodeStatusColor(status: string): string {
    return this.nodeService.getNodeStatusColor(status);
  }

  getUtilizationColor(utilization: number): string {
    return this.nodeService.getUtilizationColor(utilization);
  }

  getHealthIcon(isHealthy: boolean): string {
    return isHealthy ? 'checkCircle' : 'error';
  }

  getHealthColor(isHealthy: boolean): string {
    return isHealthy ? '#4caf50' : '#f44336';
  }

  getIconPath(iconName: string): string {
    return this.icons[iconName as keyof typeof this.icons] || '';
  }
}
