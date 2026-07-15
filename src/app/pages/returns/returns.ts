import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-returns',
  imports: [CommonModule],
  templateUrl: './returns.html',
  styleUrl: './returns.css',
})
export class Returns {
  returns = [
    {
      id:1,
      bookTitle: 'Angular Guide',
      memberName: 'Praneeth',
      issueDate: '2026-05-01',
      dueDate: '2026-06-01',
      returnDate: '2026-06-10',
      daysOverdue: 0
    },
  ]
}

