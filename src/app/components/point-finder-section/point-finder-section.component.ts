import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface PointType {
  title: string;
  description: string;
  icon: string;
  image: string;
  link: string;
}

@Component({
  selector: 'app-point-finder-section',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './point-finder-section.component.html',
  styleUrls: ['./point-finder-section.component.scss']
})
export class PointFinderSectionComponent {
  pointTypes: PointType[] = [
    {
      title: 'এজেন্ট পয়েন্ট',
      description: 'সারাদেশের সবচেয়ে এজেন্ট পয়েন্টের তালিকা',
      icon: 'https://api.iconify.design/mdi/map-marker-radius.svg?color=%2300712B&width=35',
      image: 'https://images.unsplash.com/photo-1556740758-90de374c12ad?w=600&h=400&fit=crop',
      link: '#'
    },
    {
      title: 'এটিএম ক্যাশ আউট পয়েন্ট',
      description: 'ক্যাশ আউট করা যায় এমন পার্টনার ব্যাংকগুলোর এটিএম বুথের তালিকা',
      icon: 'https://api.iconify.design/mdi/atm.svg?color=%2300712B&width=35',
      image: 'https://images.unsplash.com/photo-1556742502-ec7c0e9f34b1?w=600&h=400&fit=crop',
      link: '#'
    }
  ];

  serviceTypes: PointType[] = [
    {
      title: 'পার্সোনাল রিটেইল অ্যাকাউন্ট',
      description: 'আপনার ব্যবসা দ্রুত বাড়াতে সাহায্য করে',
      icon: 'https://api.iconify.design/mdi/account-tie.svg?color=%2300712B&width=50',
      image: '',
      link: '#'
    },
    {
      title: 'মার্চেন্ট অ্যাকাউন্ট',
      description: 'গ্রাহকদের জন্য বিভিন্ন পেমেন্টের সুবিধা',
      icon: 'https://api.iconify.design/mdi/store.svg?color=%2300712B&width=50',
      image: '',
      link: '#'
    },
    {
      title: 'পে-রোল সল্যুশন',
      description: 'কর্মচারীদের বেতন পরিশোধের ঝামেলাবিহীন উপায়',
      icon: 'https://api.iconify.design/mdi/credit-card-multiple.svg?color=%2300712B&width=50',
      image: '',
      link: '#'
    }
  ];
}