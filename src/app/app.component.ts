import { Component, OnInit } from '@angular/core';
import { theme, ThemeService } from './services/theme.service';
import { Observable } from 'rxjs';
@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  standalone: false,
  styleUrl: './app.component.css',
})
export class AppComponent {
  title = 'angular-task';

  constructor(public themeService: ThemeService) {}

  handleClick() {
    this.themeService.changeTheme();
  }
}
