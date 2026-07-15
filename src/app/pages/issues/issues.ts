import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-issues',
  imports: [CommonModule],
  templateUrl: './issues.html',
  styleUrl: './issues.css',
})
export class Issues {
  issues=[
    {
      book:'Angular Guide',
      member:'Praneeth',
      issueDate:'01-04-2026'
    },
    {
      book:'NodeJS Basics',
      member:'Rahul',
      issueDate:'02-04-2026'
    },
    {
      book:'MongoDB Handbook',
      member:'Kumar',
      issueDate:'03-05-2026'
    }

  ];
}
