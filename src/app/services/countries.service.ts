import { Injectable } from '@angular/core';
import { Apollo, gql } from 'apollo-angular';
import { BehaviorSubject } from 'rxjs';
import { Country } from '../list/listing-page/listing-page.component';
import {
  CONTINENT_OPTIONS_QUERY,
  GET_COUNTRIES_QUERY,
} from '../graphql/queries';

@Injectable({
  providedIn: 'root',
})
export class CountriesService {
  filteredData: BehaviorSubject<any[]> = new BehaviorSubject<any>([]);
  filterOptionsData: BehaviorSubject<any[]> = new BehaviorSubject<any>([]);
  dataError: BehaviorSubject<string | undefined | null> = new BehaviorSubject<
    string | undefined | null
  >(null);
  rawData: Country[] = [];

  private filteringOptions = {
    keyword: '',
    continent: '',
  };

  constructor(private apollo: Apollo) {}

  fetchContinents() {
    let options: {
      value: string;
      label: string;
    }[] = [];

    this.apollo
      .watchQuery({ query: CONTINENT_OPTIONS_QUERY, errorPolicy: 'all' })
      .valueChanges.subscribe({
        next: (response: any) => {
          response.data.continents.forEach((continent: any) => {
            options.push({
              value: continent.code,
              label: continent.name,
            });
            this.filterOptionsData.next(options);
          });
        },
      });
  }

  fetchCountries() {
    if (this.filteredData.getValue().length) return;

    this.apollo
      .query({
        query: GET_COUNTRIES_QUERY,
        errorPolicy: 'all',
      })
      .subscribe({
        next: (response: any) => {
          if (response.error) {
            this.dataError.next(`Failed to fetch Data`);
            return;
          }
          this.filteredData.next(response.data.countries);
          this.rawData = response.data.countries;
          this.dataError.next(null);
        },
      });
  }

  onSearch(searchTerm: string) {
    this.filteringOptions.keyword = searchTerm;
    this.filterData();
  }

  onSelectContinent(code: string) {
    this.filteringOptions.continent = code;
    this.filterData();
  }

  private filterData() {
    const keyword = this.filteringOptions.keyword.toLowerCase();
    const continent = this.filteringOptions.continent;

    const filteredData: any[] = this.rawData.filter(
      (data: any) =>
        (!keyword ||
          data.name.toLowerCase().includes(keyword) ||
          data.code.toLowerCase() === keyword) &&
        (!continent || data.continent.code === continent),
    );

    this.filteredData.next(filteredData);
  }
}
