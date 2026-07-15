import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-members',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './members.html',
  styleUrl: './members.css',
})
export class Members {

  showAddForm = false;

  newMember = {
    Name: '',
    Email: ''
  };

  members = [

    {
      Name: 'Praneeth',
      Email: 'praneeth@gmail.com',
      issuedBooks: 'Angular Guide',
      issueDate: '01-04-2026',
      returnDate: '10-05-2026'
    },

    {
      Name: 'Rahul',
      Email: 'rahul@gmail.com',
      issuedBooks: 'NodeJS Basics',
      issueDate: '02-04-2026',
      returnDate: 'Overdue'
    },

    {
      Name: 'Kumar',
      Email: 'kumar@gmail.com',
      issuedBooks: 'MongoDB Handbook',
      issueDate: '03-05-2026',
      returnDate: 'Overdue'
    }

  ];

  addMember() {

    if (
      !this.newMember.Name ||
      !this.newMember.Email
    ) {
      alert('Please fill all fields');
      return;
    }

    this.members.push({
      Name: this.newMember.Name,
      Email: this.newMember.Email,
      issuedBooks: 'None',
      issueDate: '-',
      returnDate: '-'
    });

    this.newMember = {
      Name: '',
      Email: ''
    };

    this.showAddForm = false;

    alert('Member Added Successfully!');
  }

}