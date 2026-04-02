import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export type theme = 'light' | 'dark';

@Injectable({
  providedIn: 'root',
})
export class ThemeService {
  private _currTheme$ = new BehaviorSubject<theme>('light');
  currTheme$ = this._currTheme$.asObservable();

  constructor() {}

  changeTheme() {
    if (this._currTheme$.getValue() === 'light') {
      this._currTheme$.next('dark');
    } else {
      this._currTheme$.next('light');
    }
  }
}
