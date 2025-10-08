import { Routes } from '@angular/router';
import { ExchangeComponent } from './pages/exchange/exchange.component';

export const routes: Routes = [
    {path: '', component: ExchangeComponent},
    {path: '*', redirectTo: ''}
];
