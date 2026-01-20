import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Service {
  title: string;
  description: string;
  image: string;
  link: string;
  icon: string;
}

@Component({
  selector: 'app-services-grid',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './services-grid.component.html',
  styleUrls: ['./services-grid.component.scss']
})
export class ServicesGridComponent {
  services: Service[] = [
    {
      title: 'পেমেন্ট',
      description: 'সারাদেশে অনলাইন এবং QR স্ক্যান করে, সবচেয়ে দ্রুত পেমেন্ট করুন ট্যাপ-এ',
      image: 'https://images.unsplash.com/photo-1556742111-a301076d9d18?w=600&h=400&fit=crop',
      link: '#',
      icon: 'https://api.iconify.design/mdi/qrcode-scan.svg?color=%23e91e63&width=45'
    },
    {
      title: 'মোবাইল রিচার্জ',
      description: 'রিচার্জ করুন যেকোনো নাম্বারে, সেরা অফারের সাথে',
      image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=600&h=400&fit=crop',
      link: '#',
      icon: 'https://api.iconify.design/mdi/cellphone.svg?color=%2316a34a&width=45'
    },
    {
      title: 'সেন্ড মানি',
      description: 'টাকা পাঠান ট্যাপ থেকে যেকোনো নাম্বারে, মুহূর্তেই',
      image: 'https://images.unsplash.com/photo-1554224311-beee460c201f?w=600&h=400&fit=crop',
      link: '#',
      icon: 'https://api.iconify.design/mdi/send.svg?color=%232196f3&width=45'
    },
    {
      title: 'ক্যাশ আউট',
      description: 'টাকা তুলুন দেশের সবচেয়ে বড় এজেন্ট এবং এটিএম নেটওয়ার্কে',
      image: 'https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?w=600&h=400&fit=crop',
      link: '#',
      icon: 'https://api.iconify.design/mdi/cash-multiple.svg?color=%23ff9800&width=45'
    }
  ];
}