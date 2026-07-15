import { Component, OnInit, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { BaseChartDirective } from 'ng2-charts';
import { ChartConfiguration} from 'chart.js';
import { RouterLink } from '@angular/router';
import { ChartData, ChartOptions } from 'chart.js';
import  ChartDataLabels from 'chartjs-plugin-datalabels';
import { ChartType} from 'chart.js';
import { Chart, registerables} from 'chart.js';
import { routes } from '../../app.routes';
import { FormsModule } from '@angular/forms';
import { ThemeService } from '../../services/theme.service';

import {
  DragDropModule,
  CdkDragDrop,
  moveItemInArray
} from '@angular/cdk/drag-drop';
Chart.register(...registerables, ChartDataLabels);

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, MatCardModule, BaseChartDirective, RouterLink,DragDropModule,FormsModule],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css'],
})
export class Dashboard implements OnInit {
  currentView: 'modern' | 'professional' = 'modern';

  constructor(private themeService: ThemeService) {
    effect(() => {
      this.currentView = this.themeService.currentView();
    });
  }
  stats= [ 
    { title: 'Total Books', value: 35, icon: '📚', click:'View All Books',route:'/books' },
    { title: 'Total Members', value: 30, icon: '👥',click:'View All Members',route:'/members' },
    { title: 'Books Issued', value: 13, icon: '📖',click:'View All Issued Books',route:'/issues' },
    { title:'Returned Books', value:11, icon:'↩️',click:'View All Returns',route:'/returns'},
    { title: 'Overdue Books ', value: 2, icon: '⏰',click:'View All Overdue Books',route:'/overdue' }
    

  ];
  showActivity = true;
showReturns = true;
showOverdue = true;
showFine = true;
showRecent = true;
showActive = true;

showCustomize = false;
  
  topBooks = [
  { title:'Angular Guide', count:25 },
  { title:'NodeJS Basics', count:18 },
  { title:'MongoDB Handbook', count:15 },
  { title:'React Essentials', count:12 }
];

upcomingReturns = [
  {
    book:'Angular Guide',
    member:'Praneeth',
    dueDate:'12-06-2026',
    
  },
  {
    book:'MongoDB Handbook',
    member:'Rahul',
    dueDate:'15-06-2026',
    
  }
  
];

overdueMembers = [
  {
    name:'Rahul',
    book:'NodeJS Basics',
    overdueDays:10,
  },
  {
    name:'Kumar',
    book:'MongoDB Handbook',
    overdueDays:7
  }
];

// Fine Summary
fineSummary = {
  collected: 2500,
  pending: 700
};
overviewItems = [
  {
    label: 'Books',
    count: 35,
    percentage: '33.6%',
    color: '#8B5CF6',
    class: 'technology'
  },
  {
    label: 'Members',
    count: 30,
    percentage: '22.4%',
    color: '#3B82F6',
    class: 'science'
  },
  {
    label: 'Issued',
    count: 13,
    percentage: '20.0%',
    color: '#10B981',
    class: 'fiction'
  },
  {
    label: 'Returned',
    count: 11,
    percentage: '14.4%',
    color: '#F59E0B',
    class: 'education'
  },
  {
    label: 'Overdue',
    count: 4,
    percentage: '9.6%',
    color: '#EC4899',
    class: 'others'
  }
];
// Recently Added Books
recentBooks = [
  'Angular Guide',
  'MongoDB Handbook',
  'React Essentials',
  'Java Mastery'
];

// Most Active Members
activeMembers = [
  {
    name: 'Praneeth',
    books: 10,
    color: '#8B5CF6'
  },
  {
    name: 'Rahul',
    books: 8,
    color: '#3B82F6'
  },
  {
    name: 'Kumar',
    books: 6,
    color: '#10B981'
  }
];

 public doughnutChartData: ChartConfiguration<'doughnut'>['data'] = {
  labels: [
    'Books',
    'Members',
    'Issued',
    'returned',
    'Overdue'
  ],

  datasets: [
    {
      data: [35, 30, 13, 11, 4],

      backgroundColor: [
        '#8B5CF6',
        '#3B82F6',
        '#10B981',
        '#F59E0B',
        '#EC4899'
      ],

      borderWidth: 2,
      borderColor: '#ffffff'
    }
  ]
};


public pieChartPlugins = [];
public pieChartType: ChartType = 'doughnut';

public pieChartOptions: any = {
  responsive: true,
  maintainAspectRatio: false,
  cutout: '70%',
  radius:'90%',

  layout: {
    padding: {
      top: 8,
      bottom: 8
    }
  },

  plugins: {
    legend: {
      display: false
    },
    datalabels: {
      display: false
    }
  }
};
monthlyData = {
  labels: ['Jan','Feb','Mar','Apr','May','Jun'],
  visitors: [120,150,180,140,200,220],
  issued: [40,55,70,50,90,105]
};

weeklyData = {
  labels: ['Week 1','Week 2','Week 3','Week 4'],
  visitors: [40,55,70,90],
  issued: [15,22,30,40]
};

dailyData = {
  labels: ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'],
  visitors: [15,20,18,25,30,28,35],
  issued: [5,8,7,10,12,11,15]
};
public monthlyChartData: ChartConfiguration<'bar'>['data'] = {
  labels: this.monthlyData.labels,

  datasets: [
    {
      label: 'Visitors',
      data: this.monthlyData.visitors,
      backgroundColor: '#6366F1'
    },

    {
      label: 'Books Issued',
      data: this.monthlyData.issued ,
      backgroundColor: '#F97316'
    }
  ]
};

public monthlyChartType: ChartType = 'bar';

public monthlyChartOptions: ChartConfiguration<'bar'>['options'] = {
  responsive: true,
  maintainAspectRatio: false,

  plugins: {
    legend: {
      position: 'top',

      labels: {
        font: {
          size: 19,
          weight: 'bold'
        }
      }
    },

    datalabels: {
      color: '#f1ecec',

      font: {
        size: 18,
        weight: 'bold'
      }
    }
  },

  scales: {

    x: {
      ticks: {
        font: {
          size: 19,      // Jan, Feb, Mar...
          weight: 'bold'
        }
      }
    },

    y: {
      beginAtZero: true,

      ticks: {
        font: {
          size: 18, 
         // 0, 50, 100, 150...
          weight: 'bold'
        }
      }
    }

  }
};

public topBooksChartData: ChartConfiguration<'bar'>['data'] = {
  labels: [
    'Angular Guide',
    'NodeJS Basics',
    'MongoDB book',
    'React Essentials'
  ],

  datasets: [
    {
      label: 'Times Borrowed',
      data: [25, 18, 15, 12],
      backgroundColor: [
        '#8B5CF6',
        '#3B82F6',
        '#10B981',
        '#F59E0B'
      ]
    }
  ]
};


public topBooksChartType: ChartType = 'bar';

public topBooksChartOptions: ChartConfiguration<'bar'>['options'] = {
  responsive: true,
  maintainAspectRatio: false,
  indexAxis: 'y',

  layout: {
    padding: {
      left: 4,
      right: 12,
      top: 8,
      bottom: 8
    }
  },

  plugins: {

    legend: {
      display: false
    },

    datalabels: {
      color: '#ffffff',

      font: {
        size: 18,
        weight: 'bold'
      }
    }
  },

  scales: {

    x: {
      beginAtZero: true,
      grid: {
        display: true,
        color:'#e5e7eb'
      },

      ticks: {
        font: {
          size: 16,
          weight: 'bold'
        }
      }
    },

    y: {
      grid: {
        display: false
      },

      ticks: {
        autoSkip: false,
        font: {
          size: 16,
          weight: 'bold'
        }
      }
    }

  }
};

changePeriod(event: Event): void {

  const value =
    (event.target as HTMLSelectElement).value;

  let selectedData;

  switch (value) {

    case 'daily':
      selectedData = this.dailyData;
      break;

    case 'weekly':
      selectedData = this.weeklyData;
      break;

    default:
      selectedData = this.monthlyData;
  }

  this.monthlyChartData = {

    labels: selectedData.labels,

    datasets: [
      {
        label: 'Visitors',
        data: selectedData.visitors,
        backgroundColor: '#6366F1'
      },

      {
        label: 'Books Issued',
        data: selectedData.issued,
        backgroundColor: '#F97316'
      }
    ]
  };
}

editMode = false;

dashboardCards = [
  'topbooks',
  'activity',
  'recent',
  'returns',
  'active',
  'overdue',
  'fine',
  'monthly',
  'pie'
];

private readonly defaultCards = [
  'topbooks',
  'activity',
  'recent',
  'returns',
  'active',
  'overdue',
  'fine',
  'monthly',
  'pie'
];

toggleCustomize() {
  this.editMode = !this.editMode;

  if (!this.editMode) {
    localStorage.setItem(
      'dashboardCards_v5',
      JSON.stringify(this.dashboardCards)
    );
  }
}

drop(event: CdkDragDrop<string[]>) {

  moveItemInArray(
    this.dashboardCards,
    event.previousIndex,
    event.currentIndex
  );

  localStorage.setItem(
    'dashboardCards_v5',
    JSON.stringify(this.dashboardCards)
  );

  setTimeout(() => window.dispatchEvent(new Event('resize')), 150);
}

ngOnInit(): void {

  const savedLayout =
    localStorage.getItem('dashboardCards_v5');

  if (savedLayout) {

    try {

      const parsed: string[] =
        JSON.parse(savedLayout);

      const valid =
        parsed.filter(card =>
          this.defaultCards.includes(card)
        );

      const missing =
        this.defaultCards.filter(card =>
          !valid.includes(card)
        );

      this.dashboardCards = [
        ...valid,
        ...missing
      ];

    } catch {

      this.dashboardCards =
        [...this.defaultCards];

    }

  }

}
}