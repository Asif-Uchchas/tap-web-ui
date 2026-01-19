import { Component, OnInit, HostListener, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { ThemeService } from '../../shared/theme.service';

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
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent implements OnInit {
  mobileMenuOpen = false;
  activeDropdown: string | null = null;
  scrolled = false;
  themeService = inject(ThemeService);
  showSearch = false;

  // Dummy data - will come from backend
  menuItems: MenuItem[] = [
    { name: 'header.home', icon: 'fi fi-rr-home', href: '#' },
    {
      name: 'header.services',
      icon: 'fi fi-rr-briefcase',
      submenu: [
        { name: 'header.send_money', icon: 'fi fi-rr-paper-plane', href: '#send-money' },
        { name: 'header.mobile_recharge', icon: 'fi fi-rr-mobile', href: '#recharge' },
        { name: 'header.cash_out', icon: 'fi fi-rr-money-bill-wave', href: '#cashout' },
        { name: 'header.make_payment', icon: 'fi fi-rr-credit-card', href: '#payment' },
        { name: 'header.pay_bills_fees', icon: 'fi fi-rr-document', href: '#bills' },
        { name: 'header.fund_transfer', icon: 'fi fi-rr-refresh', href: '#transfer' },
        { name: 'header.dps', icon: 'fi fi-rr-bank', href: '#dps' },
        { name: 'header.tickets', icon: 'fi fi-rr-ticket', href: '#tickets' }
      ]
    },
    { name: 'header.offers', icon: 'fi fi-rr-gift', href: '#offers' },
    { name: 'header.limits_and_charges', icon: 'fi fi-rr-chart-pie-alt', href: '#limits' },
    {
      name: 'header.help',
      icon: 'fi fi-rr-interrogation',
      submenu: [
        { name: 'header.faq', icon: 'fi fi-rr-comments', href: '#faq' },
        { name: 'header.contact_us', icon: 'fi fi-rr-phone-call', href: '#contact' },
        { name: 'header.support_center', icon: 'fi fi-rr-headset', href: '#support' },
        { name: 'header.user_guide', icon: 'fi fi-rr-book-alt', href: '#guide' }
      ]
    },
    { name: 'header.careers', icon: 'fi fi-rr-briefcase', href: '#careers' }
  ];

  constructor(private translate: TranslateService) {}

  @HostListener('window:scroll', [])
  onWindowScroll() {
    this.scrolled = window.pageYOffset > 20;
  }

  ngOnInit(): void {}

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
