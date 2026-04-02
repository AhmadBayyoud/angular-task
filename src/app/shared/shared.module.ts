import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SearchBarComponent } from './search-bar/search-bar.component';
import { DropdownComponent } from './dropdown/dropdown.component';
import { FormsModule } from '@angular/forms';

@NgModule({
  declarations: [SearchBarComponent, DropdownComponent],
  imports: [CommonModule, FormsModule],
  exports: [SearchBarComponent, DropdownComponent],
})
export class SharedModule {}
