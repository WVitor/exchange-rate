import { CommonModule, DatePipe, registerLocaleData } from '@angular/common';
import { Component, inject, LOCALE_ID, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ButtonModule } from 'primeng/button'
import { CardModule } from 'primeng/card'
import { InputTextModule } from 'primeng/inputtext'
import { ExchangeService } from '../../core/services/exchange.service';
import { CardExchangeComponent } from '../../shared/components/card-exchange/card-exchange.component';
import { DividerModule } from 'primeng/divider';
import { CarouselModule } from 'primeng/carousel';
import localePt from '@angular/common/locales/pt';
import { map, Observable, shareReplay } from 'rxjs';
import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';


registerLocaleData(localePt);

@Component({
  selector: 'app-exchange',
  standalone: true,
  imports: [CommonModule, FormsModule, ButtonModule, CardModule, CarouselModule, InputTextModule, CardExchangeComponent, DividerModule],
  providers: [DatePipe, { provide: LOCALE_ID, useValue: 'pt-BR' }],
  templateUrl: './exchange.component.html',
  styleUrl: './exchange.component.scss'
})
export class ExchangeComponent implements OnInit{

  private bo = inject(BreakpointObserver);

  isMobile$!: Observable<boolean>;

  currencyCode: string = '';
  targetCode: string = ''
  exchangeNow: any = null;
  historyVisible = false;
  historyData: any[] = [];
  responsiveOptions = [
    {
      breakpoint: '1199px',
      numVisible: 3,
      numScroll: 3
    },
    {
      breakpoint: '991px',
      numVisible: 2,
      numScroll: 2
    },
    {
      breakpoint: '575px',
      numVisible: 1,
      numScroll: 1
    }
  ];


  
  constructor(
    private datePipe: DatePipe,
    private exchangeService: ExchangeService
  ) {}

  ngOnInit() {
    this.isMobile$ = this.bo.observe(['(max-width: 767px)'])
      .pipe(map(r => r.matches), shareReplay(1));
  }

  onCheckRate() {
    if (!this.currencyCode.trim()) this.currencyCode = 'USD';

    this.exchangeService.getCurrentRate(this.currencyCode).subscribe({
      next: rate => {
        // Formata a data retornada
        console.log(rate)
        const formattedDate = this.datePipe.transform(rate.date, "dd/MM/yyyy - HH'h'mm");
        this.exchangeNow = {
          ...rate,
          date: formattedDate
        };
      }
      , error: err => {
        this.targetCode = ''
        this.exchangeNow = null;
        this.historyVisible = false;
        this.historyData = [];
      }
    });

    console.log(this.exchangeNow)

  


    this.targetCode = this.currencyCode
  }

  onToggleHistory() {
    if (!this.historyVisible) {
      this.exchangeService.getHistory(this.currencyCode).subscribe(history => {
        this.historyData = history;
        this.historyVisible = true;
      });
    } else {
      this.historyVisible = false;
    }
  }
}
