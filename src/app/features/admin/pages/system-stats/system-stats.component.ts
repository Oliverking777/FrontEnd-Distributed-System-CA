import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SharedModule } from '../../../../shared/shared.module';
import { AdminService } from '../../../../core/services/admin.service';
import { NotificationService } from '../../../../core/services/notification.service';
import { SystemStatisticsResponse } from '../../../../core/models/admin.model';
import { TimeAgoPipe } from '../../../../shared/pipes/time-ago.pipe';

/**
 * System Statistics Component
 * Display system-wide statistics and metrics
 */
@Component({
  selector: 'app-system-stats',
  standalone: true,
  imports: [CommonModule, SharedModule,TimeAgoPipe],
  templateUrl: './system-stats.component.html',
  styleUrls: ['./system-stats.component.css']
})
export class SystemStatsComponent implements OnInit {
  statistics?: SystemStatisticsResponse;
  isLoading = true;

  constructor(
    private adminService: AdminService,
    private notificationService: NotificationService
  ) {}

  ngOnInit(): void {
    this.loadStatistics();
  }

  loadStatistics(): void {
    this.isLoading = true;
    this.adminService.getSystemStatistics().subscribe({
      next: (stats) => {
        this.statistics = stats;
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Failed to load statistics:', error);
        this.notificationService.error('Failed to load system statistics');
        this.isLoading = false;
      }
    });
  }

  refreshStats(): void {
    this.loadStatistics();
    this.notificationService.info('Statistics refreshed');
  }

  getHealthStatusColor(status: string): string {
    switch (status) {
      case 'HEALTHY': return '#4caf50';
      case 'DEGRADED': return '#ff9800';
      case 'CRITICAL': return '#f44336';
      default: return '#9e9e9e';
    }
  }

  getStoragePercentage(): number {
    if (!this.statistics) return 0;
    return this.statistics.storage.utilizationPercent;
  }

  getStorageColor(): string {
    const percent = this.getStoragePercentage();
    if (percent >= 90) return 'warn';
    if (percent >= 75) return 'accent';
    return 'primary';
  }

  getContentTypeEntries(): Array<{type: string, count: number}> {
    if (!this.statistics?.files.filesByContentType) return [];
    return Object.entries(this.statistics.files.filesByContentType)
      .map(([type, count]) => ({ type, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 5);
  }
}
