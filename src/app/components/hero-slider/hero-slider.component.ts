import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Slide {
  title: string;
  subtitle: string;
  description: string;
  buttonText: string;
  buttonLink: string;
  image: string;
  bgColor: string;
}

@Component({
  selector: 'app-hero-slider',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './hero-slider.component.html',
  styleUrls: ['./hero-slider.component.scss']
})
export class HeroSliderComponent implements OnInit, OnDestroy {
  currentSlide = 0;
  isPlaying = true;
  private autoplayInterval: any;

  slides: Slide[] = [
    {
      title: 'কথাবার্তা প্রতারক',
      subtitle: 'রাখবো টাকা নিরাপদ',
      description: 'সবচেয়ে নিরাপদ এবং দ্রুততম ডিজিটাল পেমেন্ট সলিউশন',
      buttonText: 'বিস্তারিত জানুন',
      buttonLink: '#',
      image: 'https://images.unsplash.com/photo-1556742502-ec7c0e9f34b1?w=600&h=500&fit=crop',
      bgColor: 'linear-gradient(135deg, #e91e63 0%, #c2185b 100%)'
    },
    {
      title: 'Digital Payment',
      subtitle: 'Made Simple',
      description: 'Experience seamless transactions with our innovative mobile wallet solution',
      buttonText: 'Get Started',
      buttonLink: '#',
      image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=600&h=500&fit=crop',
      bgColor: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
    },
    {
      title: 'Secure & Fast',
      subtitle: 'Bank-Grade Security',
      description: 'Your money is protected with advanced encryption and security measures',
      buttonText: 'Learn More',
      buttonLink: '#',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=500&fit=crop',
      bgColor: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)'
    }
  ];

  ngOnInit() {
    this.startAutoplay();
  }

  ngOnDestroy() {
    this.stopAutoplay();
  }

  startAutoplay() {
    this.autoplayInterval = setInterval(() => {
      this.nextSlide();
    }, 5000);
  }

  stopAutoplay() {
    if (this.autoplayInterval) {
      clearInterval(this.autoplayInterval);
    }
  }

  toggleAutoplay() {
    this.isPlaying = !this.isPlaying;
    if (this.isPlaying) {
      this.startAutoplay();
    } else {
      this.stopAutoplay();
    }
  }

  nextSlide() {
    this.currentSlide = (this.currentSlide + 1) % this.slides.length;
  }

  prevSlide() {
    this.currentSlide = this.currentSlide === 0 ? this.slides.length - 1 : this.currentSlide - 1;
  }

  goToSlide(index: number) {
    this.currentSlide = index;
    this.stopAutoplay();
    if (this.isPlaying) {
      this.startAutoplay();
    }
  }
}