import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { SharedModule } from '../../../../shared/shared.module';
import { AdminService } from '../../../../core/services/admin.service';
import { NotificationService } from '../../../../core/services/notification.service';
import { SystemReportRequest, SystemReportResponse } from '../../../../core/models/admin.model';

/**
 * Reports Component
 * Generate and manage system reports
 */
@Component({
  selector: 'app-reports',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, SharedModule],
  templateUrl: './reports.component.html',
  styleUrls: ['./reports.component.css']
})
export class ReportsComponent implements OnInit {
  reportForm!: FormGroup;
  isGenerating = false;
  generatedReport?: SystemReportResponse;
  reportsHistory: SystemReportResponse[] = [];

  reportTypes = [
    { value: 'USERS', label: 'Users Report' },
    { value: 'FILES', label: 'Files Report' },
    { value: 'STORAGE', label: 'Storage Report' },
    { value: 'TRANSFERS', label: 'Transfers Report' },
    { value: 'SYSTEM', label: 'System Overview' }
  ];

  formatOptions = [
    { value: 'JSON', label: 'JSON' },
    { value: 'CSV', label: 'CSV' },
    { value: 'PDF', label: 'PDF' }
  ];

  availableMetrics = [
    'users',
    'files',
    'storage',
    'transfers',
    'nodes'
  ];

  constructor(
    private fb: FormBuilder,
    private adminService: AdminService,
    private notificationService: NotificationService
  ) {}

  ngOnInit(): void {
    this.initializeForm();
  }

  initializeForm(): void {
    const today = new Date();
    const lastMonth = new Date(today.getFullYear(), today.getMonth() - 1, today.getDate());

    this.reportForm = this.fb.group({
      reportType: ['SYSTEM', Validators.required],
      startDate: [lastMonth, Validators.required],
      endDate: [today, Validators.required],
      includeMetrics: [['users', 'files', 'storage'], Validators.required],
      format: ['JSON', Validators.required]
    });
  }

  onGenerateReport(): void {
    if (this.reportForm.invalid) {
      this.reportForm.markAllAsTouched();
      return;
    }

    this.isGenerating = true;

    const request: SystemReportRequest = {
      reportType: this.reportForm.value.reportType,
      startDate: this.reportForm.value.startDate,
      endDate: this.reportForm.value.endDate,
      includeMetrics: this.reportForm.value.includeMetrics,
      format: this.reportForm.value.format
    };

    this.adminService.generateReport(request).subscribe({
      next: (report) => {
        this.generatedReport = report;
        this.reportsHistory.unshift(report);
        this.notificationService.success('Report generated successfully');
        this.isGenerating = false;
      },
      error: (error) => {
        console.error('Failed to generate report:', error);
        this.notificationService.error('Failed to generate report');
        this.isGenerating = false;
      }
    });
  }

  onDownloadReport(report: SystemReportResponse): void {
    if (report.downloadUrl) {
      window.open(report.downloadUrl, '_blank');
    } else {
      this.notificationService.info('Download URL not available');
    }
  }

  onClearReport(): void {
    this.generatedReport = undefined;
  }

  getFormError(fieldName: string): string {
    const control = this.reportForm.get(fieldName);
    if (control?.hasError('required')) {
      return 'This field is required';
    }
    return '';
  }
}
