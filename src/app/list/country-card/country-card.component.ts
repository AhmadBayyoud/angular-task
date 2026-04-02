import { Component, Input } from '@angular/core';
import { Country } from '../listing-page/listing-page.component';
import { Router } from '@angular/router';

@Component({
  selector: 'app-country-card',
  standalone: false,
  templateUrl: './country-card.component.html',
  styleUrl: './country-card.component.css',
})
export class CountryCardComponent {
  @Input() country!: Country;

  constructor(private router: Router){}

  handleCardClick(code: string) {
    this.router.navigate([`${code}/details`]);
  }
}
