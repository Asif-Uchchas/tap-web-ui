import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface IconService {
  name: string;
  icon: string;
  link: string;
  color: string;
}

@Component({
  selector: 'app-icon-services-carousel',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './icon-services-carousel.component.html',
  styleUrls: ['./icon-services-carousel.component.scss']
})
export class IconServicesCarouselComponent {
  iconServices: IconService[] = [
    {
      name: 'সেন্ড মানি',
      icon: 'https://api.iconify.design/mdi/send-circle.svg?color=%23e91e63&width=55',
      link: '#',
      color: '#e91e63'
    },
    {
      name: 'মোবাইল রিচার্জ',
      icon: 'https://api.iconify.design/mdi/cellphone-wireless.svg?color=%2316a34a&width=55',
      link: '#',
      color: '#16a34a'
    },
    {
      name: 'পেমেন্ট',
      icon: 'https://api.iconify.design/mdi/shopping-outline.svg?color=%23f59e0b&width=55',
      link: '#',
      color: '#f59e0b'
    },
    {
      name: 'ক্যাশ আউট',
      icon: 'https://api.iconify.design/mdi/hand-coin.svg?color=%2306b6d4&width=55',
      link: '#',
      color: '#06b6d4'
    },
    {
      name: 'ট্যাপ বাজার',
      icon: 'https://api.iconify.design/mdi/storefront.svg?color=%238b5cf6&width=55',
      link: '#',
      color: '#8b5cf6'
    },
    {
      name: 'অ্যাড মানি',
      icon: 'https://api.iconify.design/mdi/wallet-plus.svg?color=%23ec4899&width=55',
      link: '#',
      color: '#ec4899'
    },
    {
      name: 'পে বিল',
      icon: 'https://api.iconify.design/mdi/receipt-text.svg?color=%23f97316&width=55',
      link: '#',
      color: '#f97316'
    }
  ];

  scroll(direction: 'left' | 'right') {
    const carousel = document.querySelector('.services-carousel') as HTMLElement;
    const scrollAmount = 300;
    
    if (direction === 'left') {
      carousel.scrollLeft -= scrollAmount;
    } else {
      carousel.scrollLeft += scrollAmount;
    }
  }
}