import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface NewsItem {
  title: string;
  date: string;
  views: string;
  image: string;
  link: string;
  category: string;
}

@Component({
  selector: 'app-news-blog-section',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './news-blog-section.component.html',
  styleUrls: ['./news-blog-section.component.scss']
})
export class NewsBlogSectionComponent {
  newsItems: NewsItem[] = [
    {
      title: 'আন্তর্জাতিক ক্লাউডেরা ভেটা ইনোপ্যাট অ্যাওয়ার্ডস পেলো ট্যাপ',
      date: 'পোস্ট তারিখ ০৭ ডিসেম্বর ২০২৫',
      views: '২ মিনিটের পাঠ্য',
      image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&h=400&fit=crop',
      link: '#',
      category: 'পুরস্কার'
    },
    {
      title: 'টানা ষষ্ঠবারের মেজো দেশের সবচেয়ে সেরা ব্র্যান্ড ট্যাপ',
      date: 'পোস্ট তারিখ ০৯ জানুয়ারি ২০২৫',
      views: '৩ মিনিটের পাঠ্য',
      image: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=600&h=400&fit=crop',
      link: '#',
      category: 'সংবাদ'
    },
    {
      title: 'ফিনটেক পাইওনিয়ার-এর সম্মানা পেলো ট্যাপ',
      date: 'পোস্ট তারিখ ১৯ আগষ্ট ২০২৫',
      views: '১৫ মিনিটের পাঠ্য',
      image: 'https://images.unsplash.com/photo-1556761175-b413da4baf72?w=600&h=400&fit=crop',
      link: '#',
      category: 'অর্জন'
    }
  ];
}