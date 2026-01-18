import { Component, OnInit, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';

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
  imports: [CommonModule],
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent implements OnInit {
  mobileMenuOpen = false;
  activeDropdown: string | null = null;
  scrolled = false;

  // Dummy data - will come from backend
  menuItems: MenuItem[] = [
    { name: 'Home', icon: '🏠', href: '#' },
    {
      name: 'Services',
      icon: '💼',
      submenu: [
        { name: 'Send Money', icon: '💸', href: '#send-money' },
        { name: 'Mobile Recharge', icon: '📱', href: '#recharge' },
        { name: 'Cash Out', icon: '💰', href: '#cashout' },
        { name: 'Make Payment', icon: '💳', href: '#payment' },
        { name: 'Pay Bills/Fees', icon: '📄', href: '#bills' },
        { name: 'Fund Transfer', icon: '🔄', href: '#transfer' },
        { name: 'DPS', icon: '🏦', href: '#dps' },
        { name: 'Tickets', icon: '🎫', href: '#tickets' }
      ]
    },
    { name: 'Offers', icon: '🎁', href: '#offers' },
    { name: 'Limits and Charges', icon: '📊', href: '#limits' },
    {
      name: 'Help',
      icon: '❓',
      submenu: [
        { name: 'FAQ', icon: '💬', href: '#faq' },
        { name: 'Contact Us', icon: '📞', href: '#contact' },
        { name: 'Support Center', icon: '🛟', href: '#support' },
        { name: 'User Guide', icon: '📖', href: '#guide' }
      ]
    },
    { name: 'Careers', icon: '💼', href: '#careers' }
  ];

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
}
