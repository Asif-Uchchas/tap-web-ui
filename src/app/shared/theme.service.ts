import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ThemeService {
  private _theme = signal('light');

  get theme() {
    return this._theme.asReadonly();
  }

  setTheme(theme: string) {
    this._theme.set(theme);
    if (typeof window !== 'undefined') {
      document.body.className = theme;
    }
  }

  toggleTheme() {
    const newTheme = this.theme() === 'light' ? 'dark' : 'light';
    this.setTheme(newTheme);
  }
}
