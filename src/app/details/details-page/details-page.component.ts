import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-details-page',
  standalone: false,
  templateUrl: './details-page.component.html',
  styleUrl: './details-page.component.css',
})
export class DetailsPageComponent implements OnInit {
  country!: any;
  constructor(
    private route: ActivatedRoute,
    private http: HttpClient,
  ) {}

  ngOnInit(): void {
    let countryCode: string = '';
    let nativeName: string[] = [];
    let currencies: string[] = [];
    let languages: string[] = [];

    this.route.paramMap.subscribe(
      (params) => (countryCode = params.get('code') || ''),
    );
    let countryObservable = this.http.get<any>(
      `https://restcountries.com/v3.1/alpha/${countryCode}`,
    );
    countryObservable.subscribe({
      next: (response) => {
        this.country = response[0];
        Object.entries(this.country.name.nativeName).forEach((entry: any) => nativeName.push(entry[1].official));
        Object.entries(this.country.currencies).forEach((entry: any) => currencies.push(entry[0]));
        Object.entries(this.country.languages).forEach((entry: any) => languages.push(entry[1]));

        this.country.name.nativeName = nativeName.join(' ,');
        this.country.currencies = currencies.join(' ,');
        this.country.languages = languages.join(' ,');
      },
    });
  }
}
