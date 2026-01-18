import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

interface FooterSection {
  title: string;
  links: FooterLink[];
}

interface FooterLink {
  name: string;
  href: string;
}

interface SocialLink {
  name: string;
  icon: string;
  href: string;
}

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.scss']
})
export class FooterComponent implements OnInit {
  currentYear = new Date().getFullYear();

  // Dummy data - will come from backend
  footerSections: FooterSection[] = [
    {
      title: 'Company',
      links: [
        { name: 'About Us', href: '#about' },
        { name: 'Board of Directors', href: '#board' },
        { name: 'Career', href: '#career' },
        { name: 'TAP Agent List', href: '#agents' },
        { name: 'Merchant Portal', href: '#merchant' }
      ]
    },
    {
      title: 'Services',
      links: [
        { name: 'Send Money', href: '#send' },
        { name: 'Mobile Recharge', href: '#recharge' },
        { name: 'Cash Out', href: '#cashout' },
        { name: 'Bill Payment', href: '#bills' },
        { name: 'Fund Transfer', href: '#transfer' }
      ]
    },
    {
      title: 'Support',
      links: [
        { name: 'Form Download', href: '#forms' },
        { name: 'FAQ', href: '#faq' },
        { name: 'Limit and Charge', href: '#limits' },
        { name: 'Terms and Conditions', href: '#terms' },
        { name: 'Privacy Policy', href: '#privacy' }
      ]
    },
    {
      title: 'Resources',
      links: [
        { name: 'User Guide', href: '#guide' },
        { name: 'Security Tips', href: '#security' },
        { name: 'Blog', href: '#blog' },
        { name: 'Press Release', href: '#press' },
        { name: 'Sitemap', href: '#sitemap' }
      ]
    }
  ];

  socialLinks: SocialLink[] = [
    { name: 'Facebook', icon: 'facebook', href: '#' },
    { name: 'LinkedIn', icon: 'linkedin', href: '#' },
    { name: 'YouTube', icon: 'youtube', href: '#' },
    { name: 'Instagram', icon: 'instagram', href: '#' },
    { name: 'Twitter', icon: 'twitter', href: '#' }
  ];

  ngOnInit(): void {}
}
