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
  imports: [CommonModule, ReactiveFormsModule, SharedModule,TimeAgoPipe],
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
    return isHealthy ? 'check_circle' : 'error';
  }

  getHealthColor(isHealthy: boolean): string {
    return isHealthy ? '#4caf50' : '#f44336';
  }
}
