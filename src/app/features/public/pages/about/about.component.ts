import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';

interface TeamMember {
  name: string;
  role: string;
  icon: string;
}

/**
 * About Page Component
 * Company information and team
 */
@Component({
  selector: 'app-about',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatIconModule
  ],
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.css']
})
export class AboutComponent {
  teamMembers: TeamMember[] = [
    { name: 'System Architecture', role: 'Distributed Design', icon: 'architecture' },
    { name: 'Security', role: 'Encryption & Auth', icon: 'security' },
    { name: 'Performance', role: 'Speed & Reliability', icon: 'speed' },
    { name: 'Support', role: '24/7 Assistance', icon: 'support_agent' }
  ];

  values = [
    {
      icon: 'verified_user',
      title: 'Security First',
      description: 'Your data security is our top priority with end-to-end encryption.'
    },
    {
      icon: 'tips_and_updates',
      title: 'Innovation',
      description: 'Constantly improving and innovating to provide the best experience.'
    },
    {
      icon: 'groups',
      title: 'User-Centric',
      description: 'Designed with users in mind for intuitive and powerful features.'
    },
    {
      icon: 'public',
      title: 'Accessibility',
      description: 'Available anywhere, anytime, on any device.'
    }
  ];
}
