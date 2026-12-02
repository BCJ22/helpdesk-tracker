import { Routes } from '@angular/router';
import { authGuard } from './auth.guard';
import { Login } from './login/login';
import { TicketList } from './ticket-list/ticket-list';

export const routes: Routes = [
  { path: 'login', component: Login },
  { path: 'tickets', component: TicketList, canActivate: [authGuard] },
  { path: '', redirectTo: 'tickets', pathMatch: 'full' },
  { path: '**', redirectTo: 'tickets' },
];