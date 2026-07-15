import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ThemeService {
  private readonly STORAGE_KEY = 'library_dashboard_theme';
  
  currentView = signal<'modern' | 'professional'>(
    (localStorage.getItem(this.STORAGE_KEY) as 'modern' | 'professional') || 'modern'
  );

  setTheme(theme: 'modern' | 'professional') {
    this.currentView.set(theme);
    localStorage.setItem(this.STORAGE_KEY, theme);
  }
}
