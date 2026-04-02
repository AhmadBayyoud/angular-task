import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ListingPageComponent } from './listing-page/listing-page.component';
import { CountryCardComponent } from './country-card/country-card.component';
import { SharedModule } from '../shared/shared.module';

@NgModule({
  declarations: [ListingPageComponent, CountryCardComponent],
  imports: [CommonModule, FormsModule, SharedModule],
  exports: [ListingPageComponent],
})
export class ListModule {}
