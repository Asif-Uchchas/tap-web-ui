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
      icon: 'https://api.iconify.design/mdi/send-circle.svg?color=%2300712B&width=55',
      link: '#',
      color: '#00712B'
    },
    {
      name: 'মোবাইল রিচার্জ',
      icon: 'https://api.iconify.design/mdi/cellphone-wireless.svg?color=%2300712B&width=55',
      link: '#',
      color: '#00712B'
    },
    {
      name: 'পেমেন্ট',
      icon: 'https://api.iconify.design/mdi/shopping-outline.svg?color=%2300712B&width=55',
      link: '#',
      color: '#00712B'
    },
    {
      name: 'ক্যাশ আউট',
      icon: 'https://api.iconify.design/mdi/hand-coin.svg?color=%2300712B&width=55',
      link: '#',
      color: '#00712B'
    },
    {
      name: 'ট্যাপ বাজার',
      icon: 'https://api.iconify.design/mdi/storefront.svg?color=%2300712B&width=55',
      link: '#',
      color: '#00712B'
    },
    {
      name: 'অ্যাড মানি',
      icon: 'https://api.iconify.design/mdi/wallet-plus.svg?color=%2300712B&width=55',
      link: '#',
      color: '#00712B'
    },
    {
      name: 'পে বিল',
      icon: 'https://api.iconify.design/mdi/receipt-text.svg?color=%2300712B&width=55',
      link: '#',
      color: '#00712B'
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