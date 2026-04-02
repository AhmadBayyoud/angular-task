import { Component, EventEmitter, Output } from '@angular/core';
import { ThemeService } from '../../services/theme.service';

@Component({
  selector: 'app-search-bar',
  standalone: false,
  templateUrl: './search-bar.component.html',
  styleUrl: './search-bar.component.css',
})
export class SearchBarComponent {
  @Output() search: EventEmitter<string> = new EventEmitter<string> ();
  searchValue!: string;

  constructor(public themeService: ThemeService) {}

  handleOnChange(event: any) {
    this.search.emit(event);
  }
}
