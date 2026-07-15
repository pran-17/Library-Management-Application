import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ChartType } from 'chart.js';
import { ChartConfiguration } from 'chart.js/auto';
import { BaseChartDirective } from 'ng2-charts';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-report',
  imports: [FormsModule,CommonModule,BaseChartDirective],
  templateUrl: './report.html',
  styleUrl: './report.css',
})
export class Report {
  searchText = '';

  public pieChartData: ChartConfiguration<'doughnut'>['data'] = {
  labels: [
    'Books',
    'Members',
    'Issued',
    'Returned',
    'Overdue'
  ],
  datasets: [
    {
      data: [5,20,3,1,2],
      backgroundColor: [
        '#3b82f6',
        '#22c55e',
        '#f59e0b',
        '#06b6d4',
        '#ef4444'
      ]
    }
  ]
};

public pieChartType: ChartType = 'doughnut';

public monthlyChartData: ChartConfiguration<'bar'>['data'] = {
  labels: [
    'January',
    'February',
    'March',
    'April',
    'May',
    'June'
  ],

  datasets: [
    {
      label: 'Visitors',
      data: [120, 150, 180, 140, 200, 220],
      backgroundColor: '#3b82f6'
    },

    {
      label: 'Books Issued',
      data: [45, 60, 75, 55, 90, 110],
      backgroundColor: '#22c55e'
    }
  ]
};

public monthlyChartType: ChartType = 'bar';

reportRows = [
  { type: 'Total Books', count: 5, status: 'Available' },
  { type: 'Issued Books', count: 5, status: 'Active' },
  { type: 'Returned Books', count: 1, status: 'Completed' },
  { type: 'Overdue Books', count: 2, status: 'Attention Required' }
];

toggleFilter(type: string) {
  if (this.searchText.toLowerCase() === type.toLowerCase()) {
    this.searchText = '';
  } else {
    this.searchText = type;
  }
}

get filteredReportRows() {
  if (!this.searchText) {
    return this.reportRows;
  }
  const query = this.searchText.toLowerCase();
  return this.reportRows.filter(row =>
    row.type.toLowerCase().includes(query) ||
    row.status.toLowerCase().includes(query)
  );
}

}
