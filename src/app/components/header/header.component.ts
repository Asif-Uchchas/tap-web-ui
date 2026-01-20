import { Component, OnInit, HostListener, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { ThemeService } from '../../shared/theme.service';
import { MenuService } from '../../shared/menu.service';

interface MenuItem {
  name: string;
  icon: string;
  href?: string;
  submenu?: SubMenuItem[];
}

interface SubMenuItem {
  name: string;
  icon: string;
  href: string;
}

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, TranslateModule],
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss'],
})
export class HeaderComponent implements OnInit {
  mobileMenuOpen = false;
  activeDropdown: string | null = null;
  scrolled = false;
  themeService = inject(ThemeService);
  menuService = inject(MenuService);
  showSearch = false;

  menuItems: MenuItem[] = []; // Initialize as empty array, will be populated from API

  constructor(private translate: TranslateService) {}

  @HostListener('window:scroll', [])
  onWindowScroll() {
    this.scrolled = window.pageYOffset > 20;
  }

  ngOnInit(): void {
    this.menuService.getMenuItems().subscribe((items: MenuItem[]) => {
      this.menuItems = items;
    });
  }

  toggleMobileMenu(): void {
    this.mobileMenuOpen = !this.mobileMenuOpen;
    if (!this.mobileMenuOpen) {
      this.activeDropdown = null;
    }
  }

  toggleDropdown(menuName: string): void {
    this.activeDropdown = this.activeDropdown === menuName ? null : menuName;
  }

  closeDropdown(): void {
    setTimeout(() => {
      this.activeDropdown = null;
    }, 200);
  }

  switchLang(lang: string) {
    this.translate.use(lang);
  }

  toggleTheme() {
    this.themeService.toggleTheme();
  }

  toggleSearch() {
    this.showSearch = !this.showSearch;
  }
}
