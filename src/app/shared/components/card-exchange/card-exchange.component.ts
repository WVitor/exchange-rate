import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { CardModule } from 'primeng/card';
import { ExchangeHistory } from '../../../core/services/exchange.service';

@Component({
  selector: 'app-card-exchange',
  standalone: true,
  imports: [CommonModule, CardModule],
  templateUrl: './card-exchange.component.html',
  styleUrl: './card-exchange.component.scss'
})
export class CardExchangeComponent {
  @Input() dayData!: ExchangeHistory;

  getDiffColor(): string {
    return this.dayData.diff >= 0 ? 'success' : 'danger';
  }

  getDiffSymbol(): string {
    return this.dayData.diff >= 0 ? '↑' : '↓';
  }
}
