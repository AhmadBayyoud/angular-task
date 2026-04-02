import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ListingPageComponent } from './list/listing-page/listing-page.component';
import { DetailsPageComponent } from './details/details-page/details-page.component';
const routes: Routes = [
  {
    path: '',
    component: ListingPageComponent,
  },
  {
    path: ':code/details',
    component: DetailsPageComponent,
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
