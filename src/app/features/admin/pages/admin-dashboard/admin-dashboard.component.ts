import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { SharedModule } from '../../../../shared/shared.module';
import { AdminService } from '../../../../core/services/admin.service';
import { DashboardSummaryResponse, Alert } from '../../../../core/models/admin.model';
import { TimeAgoPipe } from '../../../../shared/pipes/time-ago.pipe';
import { TruncatePipe } from '../../../../shared/pipes/truncate.pipe';

/**
 * Admin Dashboard Component
 * Overview of system statistics and health
 */
@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule, SharedModule,TimeAgoPipe,TruncatePipe],
  templateUrl: './admin-dashboard.component.html',
  styleUrls: ['./admin-dashboard.component.css']
})
export class AdminDashboardComponent implements OnInit {
  dashboardData?: DashboardSummaryResponse;
  isLoading = true;

  constructor(private adminService: AdminService) {}

  ngOnInit(): void {
    this.loadDashboardData();
  }

  loadDashboardData(): void {
    this.adminService.getDashboardSummary().subscribe({
      next: (data) => {
        this.dashboardData = data;
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Failed to load dashboard data:', error);
        this.isLoading = false;
      }
    });
  }

  getAlertIcon(severity: string): string {
    switch (severity) {
      case 'CRITICAL': return 'error';
      case 'ERROR': return 'warning';
      case 'WARNING': return 'info';
      default: return 'notifications';
    }
  }

  getAlertColor(severity: string): string {
    switch (severity) {
      case 'CRITICAL': return '#f44336';
      case 'ERROR': return '#ff5722';
      case 'WARNING': return '#ff9800';
      default: return '#2196f3';
    }
  }
}
