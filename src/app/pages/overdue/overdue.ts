import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-overdue',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './overdue.html',
  styleUrl: './overdue.css',
})
export class Overdue {
  overdue = [
    /*{
      id:1,
      bookTitle: 'Angular Guide',
      memberName: 'Praneeth',
      issueDate: '2026-05-01',
      dueDate: '2026-06-01',
      daysOverdue: 0
    }*/
    {
      id:3,
      bookTitle: 'NodeJS Basics',
      memberName: 'Rahul',
      issueDate: '2026-05-15',
      dueDate: '2026-06-15',
      daysOverdue: 5,
      fine:50
    },
    {
      id: 4,
      bookTitle: 'MongoDB Handbook',
      memberName: 'Kumar',
      issueDate: '15-05-2026',
      dueDate: '25-05-2026',
      daysOverdue: 15,
      fine: 150
    }
  ];
}
