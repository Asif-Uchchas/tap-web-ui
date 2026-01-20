import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Feature {
  title: string;
  description: string;
  image: string;
  link: string;
  bgColor: string;
  textColor: string;
}

@Component({
  selector: 'app-split-feature-section',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './split-feature-section.component.html',
  styleUrls: ['./split-feature-section.component.scss']
})
export class SplitFeatureSectionComponent implements OnInit, OnDestroy {
  isAnimated = false;
  private observer?: IntersectionObserver;

  features: Feature[] = [
    {
      title: 'চিলিং মুভ কাঁপিং মেকোনো ট্যুর',
      description: 'আগামী পর্যটন খাতের হোটেল-রেসোর্ট হতে সরাসরি আপডেট পাবেন',
      image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=500&h=400&fit=crop',
      link: '#',
      bgColor: 'linear-gradient(135deg, #e91e63 0%, #f06292 100%)',
      textColor: '#ffffff'
    },
    {
      title: 'মেট্রোরেল কার্ড রিচার্জ অফার',
      description: 'ট্যাপ দিয়ে রিচার্জ করুন ট্যাপ-এ মেয়াদী সাথে থাকছে বিশেষ ছাড়',
      image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=500&h=400&fit=crop',
      link: '#',
      bgColor: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      textColor: '#ffffff'
    },
    {
      title: 'এজেন্ট পয়েন্ট',
      description: 'সারাদেশের সবচেয়ে এজেন্ট পয়েন্টের তালিকা',
      image: 'https://images.unsplash.com/photo-1556740758-90de374c12ad?w=500&h=400&fit=crop',
      link: '#',
      bgColor: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
      textColor: '#ffffff'
    },
    {
      title: 'এটিএম ক্যাশ আউট পয়েন্ট',
      description: 'ক্যাশ আউট করা যায় এমন পার্টনার ব্যাংকগুলোর এটিএম বুথের তালিকা',
      image: 'https://images.unsplash.com/photo-1556742502-ec7c0e9f34b1?w=500&h=400&fit=crop',
      link: '#',
      bgColor: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
      textColor: '#ffffff'
    }
  ];

  ngOnInit() {
    this.setupIntersectionObserver();
  }

  ngOnDestroy() {
    if (this.observer) {
      this.observer.disconnect();
    }
  }

  private setupIntersectionObserver() {
    this.observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            this.isAnimated = true;
          }
        });
      },
      { threshold: 0.1 }
    );

    setTimeout(() => {
      const elements = document.querySelectorAll('.feature-wrapper');
      elements.forEach(el => this.observer?.observe(el));
    }, 100);
  }
}