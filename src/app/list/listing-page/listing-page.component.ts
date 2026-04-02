import { Component, OnInit } from '@angular/core';
import { gql, Apollo } from 'apollo-angular';
import { CountriesService } from '../../services/countries.service';

export interface Continent {
  name: string;
  code: string;
}

export interface Country {
  name: string;
  continent: Continent;
  phone: string;
  currency: string;
  code: string;
  emoji: string;
}

@Component({
  selector: 'app-listing-page',
  standalone: false,
  templateUrl: './listing-page.component.html',
  styleUrl: './listing-page.component.css',
})
export class ListingPageComponent implements OnInit {
  countries: Country[] = [];
  dropdownPlaceholder: string = 'Select a continent'

  constructor(public dataOperations: CountriesService) {}

  ngOnInit() {
    this.dataOperations.fetchCountries();
    this.dataOperations.fetchContinents();
  }

  onSearch(term: any) {
    this.dataOperations.onSearch(term);
  }

  onFilter(filterOption: string) {
    this.dataOperations.onSelectContinent(filterOption);
  }
}
