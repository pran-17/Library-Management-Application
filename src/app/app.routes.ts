import { Routes } from '@angular/router';
import { Dashboard } from './pages/dashboard/dashboard';
import { Books } from './pages/books/books';
import { Members } from './pages/members/members';
import { Issues } from './pages/issues/issues';
import { Returns } from './pages/returns/returns';
import { Report } from './pages/report/report';
import { Overdue } from './pages/overdue/overdue';

export const routes: Routes = [

{ path: '', component: Dashboard },
{ path: 'books', component: Books },
{ path: 'members', component: Members },
{ path: 'issues', component: Issues },
{ path: 'returns', component: Returns },
{ path: 'report', component: Report },
{ path: 'overdue', component: Overdue },
];