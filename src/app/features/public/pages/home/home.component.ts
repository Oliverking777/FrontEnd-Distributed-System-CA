import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';

interface Feature {
  icon: string;
  title: string;
  description: string;
}

/**
 * Home Page Component
 * Landing page with features and CTA
 */
@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatButtonModule,
    MatIconModule,
    MatCardModule
  ],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {
  features: Feature[] = [
    {
      icon: 'security',
      title: 'Secure Storage',
      description: 'Your files are encrypted and stored securely across multiple nodes for maximum protection.'
    },
    {
      icon: 'cloud_sync',
      title: 'Distributed System',
      description: 'Files are replicated across multiple storage nodes ensuring high availability and reliability.'
    },
    {
      icon: 'speed',
      title: 'Fast Access',
      description: 'Quick upload and download speeds with optimized data transfer and caching mechanisms.'
    },
    {
      icon: 'backup',
      title: 'Automatic Backup',
      description: 'Automatic replication ensures your data is always backed up and never lost.'
    },
    {
      icon: 'admin_panel_settings',
      title: 'Easy Management',
      description: 'Intuitive dashboard to manage your files, users, and storage with powerful admin tools.'
    },
    {
      icon: 'insights',
      title: 'Analytics',
      description: 'Detailed statistics and insights about your storage usage, transfers, and system health.'
    }
  ];

  stats = [
    { value: '99.9%', label: 'Uptime' },
    { value: '10TB+', label: 'Storage' },
    { value: '1000+', label: 'Users' },
    { value: '24/7', label: 'Support' }
  ];
}
