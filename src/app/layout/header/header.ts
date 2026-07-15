import { Component, OnInit, OnDestroy, HostListener, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink, Router } from '@angular/router';
import { ThemeService } from '../../services/theme.service';

@Component({
  selector: 'app-header',
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header implements OnInit, OnDestroy {
  searchText = '';
  isDropdownOpen = false;

  constructor(
    public themeService: ThemeService,
    private router: Router,
    private elementRef: ElementRef
  ) {}
  
  searchResults: any[] = [];
  
  currentDate = '';
  currentDay = '';
  private timer: any;

  ngOnInit() {
    this.updateDateTime();
    this.timer = setInterval(() => this.updateDateTime(), 1000);
  }

  ngOnDestroy() {
    if (this.timer) {
      clearInterval(this.timer);
    }
  }

  updateDateTime() {
    const now = new Date();
    // Format: "29 June 2026"
    const optionsDate: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'long', year: 'numeric' };
    this.currentDate = now.toLocaleDateString('en-US', optionsDate);
    // Format: "Monday"
    const optionsDay: Intl.DateTimeFormatOptions = { weekday: 'long' };
    this.currentDay = now.toLocaleDateString('en-US', optionsDay);
  }
  
  allData = [

  // Books
  {
    type: 'Book',
    name: 'Angular Guide',
    date: '01-06-2026',
    route: '/books'
  },

  {
    type: 'Book',
    name: 'Node JS Basics',
    date: '02-06-2026',
    route: '/books'
  },

  // Members
  {
    type: 'Member',
    name: 'Praneeth',
    date: '15-05-2026',
    route: '/members'
  },

  {
    type: 'Member',
    name: 'Rahul',
    date: '20-05-2026',
    route: '/members'
  },

  // Issues
  {
    type: 'Issue',
    name: 'Angular Guide',
    member: 'Praneeth',
    issueDate: '01-06-2026',
    route: '/issues'
  },

  {
    type: 'Issue',
    name: 'Node JS Basics',
    member: 'Rahul',
    issueDate: '02-06-2026',
    route: '/issues'
  },

  // Overdue
  {
    type: 'Overdue',
    name: 'MongoDB Handbook',
    member: 'Kumar',
    dueDate: '25-05-2026',
    fine: 150,
    route: '/overdue'
  },
  {
    type: 'Report',
    name: 'analysis',
    member: 'admin',
    dueDate: '25-05-2026',
    fine: 150,
    route: '/report'
  }

];
search() {

  const searchValue =
    this.searchText.toLowerCase();

  this.searchResults =
    this.allData.filter(item =>

      item.name?.toLowerCase()
      .includes(searchValue)

      ||

      item.type?.toLowerCase()
      .includes(searchValue)

      ||

      item.member?.toLowerCase()
      .includes(searchValue)

      ||

      item.issueDate?.toLowerCase()
      .includes(searchValue)

      ||

      item.dueDate?.toLowerCase()
      .includes(searchValue)

      ||

      item.date?.toLowerCase()
      .includes(searchValue)

      ||

      item.fine?.toString()
      .includes(searchValue)

    );

    
}

clearSearch() {
  this.searchText = '';
  this.searchResults = [];
}

toggleDropdown(event: Event) {
  event.stopPropagation();
  this.isDropdownOpen = !this.isDropdownOpen;
}

selectTheme(theme: 'modern' | 'professional') {
  this.themeService.setTheme(theme);
  this.isDropdownOpen = false;
}

isDashboardRoute(): boolean {
  return this.router.url === '/' || this.router.url === '/dashboard';
}

@HostListener('document:click', ['$event'])
onDocumentClick(event: Event) {
  if (!this.elementRef.nativeElement.contains(event.target)) {
    this.isDropdownOpen = false;
  }
}
}
