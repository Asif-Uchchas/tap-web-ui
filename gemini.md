okay so here is what you need to do, the landing page is a single component now, but it should act like a container and there would be multiple components there, you need to run commands to make components. what I'm about to give you has bkash all over it but you need to use TAP or in bangla - ট্যাপ, the landing page can now be like this-

import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HeroSliderComponent } from './hero-slider/hero-slider.component';
import { ServicesGridComponent } from './services-grid/services-grid.component';
import { IconServicesCarouselComponent } from './icon-services-carousel/icon-services-carousel.component';
import { SplitFeatureSectionComponent } from './split-feature-section/split-feature-section.component';
import { NewsBlogSectionComponent } from './news-blog-section/news-blog-section.component';
import { PointFinderSectionComponent } from './point-finder-section/point-finder-section.component';

@Component({
  selector: 'app-landing-page',
  standalone: true,
  imports: [
    CommonModule,
    HeroSliderComponent,
    ServicesGridComponent,
    IconServicesCarouselComponent,
    SplitFeatureSectionComponent,
    NewsBlogSectionComponent,
    PointFinderSectionComponent
  ],
  template: `
    <div class="landing-page">
      <!-- Hero Slider Section -->
      <app-hero-slider />

      <!-- Services Grid Section -->
      <app-services-grid />

      <!-- Icon Services Carousel -->
      <app-icon-services-carousel />

      <!-- Split Feature Section (2x2 grid with animation from sides) -->
      <app-split-feature-section />

      <!-- News & Blog Section -->
      <app-news-blog-section />

      <!-- Point Finder Section -->
      <app-point-finder-section />

      <!-- Call to Action Banner -->
      <section class="cta-banner">
        <div class="container">
          <div class="cta-content">
            <div class="cta-text">
              <h2 class="cta-title">বিকাশ অ্যাপ ডাউনলোড করুন</h2>
              <p class="cta-description">
                দেশের সবচেয়ে বিশ্বস্ত ডিজিটাল ফিনান্সিয়াল সার্ভিস
              </p>
            </div>
            <div class="cta-buttons">
              <a href="#" class="store-button">
                <img src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg" alt="Google Play" />
              </a>
              <a href="#" class="store-button">
                <img src="https://upload.wikimedia.org/wikipedia/commons/3/3c/Download_on_the_App_Store_Badge.svg" alt="App Store" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  `,
  styles: [`
    .landing-page {
      min-height: 100vh;
      background: #ffffff;
    }

    .cta-banner {
      padding: 5rem 0;
      background: linear-gradient(135deg, #e91e63 0%, #c2185b 100%);
      color: white;

      @media (max-width: 768px) {
        padding: 3rem 0;
      }
    }

    .container {
      max-width: 1280px;
      margin: 0 auto;
      padding: 0 1.5rem;

      @media (max-width: 768px) {
        padding: 0 1rem;
      }
    }

    .cta-content {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 3rem;

      @media (max-width: 968px) {
        flex-direction: column;
        text-align: center;
        gap: 2rem;
      }
    }

    .cta-title {
      font-size: 2.5rem;
      font-weight: 800;
      margin-bottom: 1rem;

      @media (max-width: 768px) {
        font-size: 1.75rem;
      }
    }

    .cta-description {
      font-size: 1.25rem;
      opacity: 0.95;

      @media (max-width: 768px) {
        font-size: 1rem;
      }
    }

    .cta-buttons {
      display: flex;
      gap: 1.5rem;
      flex-wrap: wrap;

      @media (max-width: 968px) {
        justify-content: center;
      }

      @media (max-width: 576px) {
        flex-direction: column;
        gap: 1rem;
      }
    }

    .store-button {
      display: block;
      transition: all 0.3s ease;

      img {
        height: 60px;
        width: auto;

        @media (max-width: 576px) {
          height: 50px;
        }
      }

      &:hover {
        transform: translateY(-4px) scale(1.05);
      }
    }
  `]
})
export class LandingPageComponent {}

the other components that you need to create are-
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
  template: `
    <section class="hero-slider">
      <div class="container">
        <div class="slider-wrapper">
          <div class="slides" [style.transform]="'translateX(-' + currentSlide * 100 + '%)'">
            <div *ngFor="let slide of slides; let i = index" 
                 class="slide" 
                 [style.background]="slide.bgColor">
              <div class="slide-content">
                <div class="text-content">
                  <h1 class="slide-title">{{ slide.title }}</h1>
                  <h2 class="slide-subtitle">{{ slide.subtitle }}</h2>
                  <p class="slide-description">{{ slide.description }}</p>
                  <a [href]="slide.buttonLink" class="cta-button">{{ slide.buttonText }}</a>
                </div>
                <div class="image-content">
                  <img [src]="slide.image" [alt]="slide.title" />
                </div>
              </div>
            </div>
          </div>

          <!-- Navigation Arrows -->
          <button class="nav-arrow prev" (click)="prevSlide()" aria-label="Previous slide">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M15 18L9 12L15 6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
            </svg>
          </button>
          <button class="nav-arrow next" (click)="nextSlide()" aria-label="Next slide">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M9 18L15 12L9 6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
            </svg>
          </button>

          <!-- Dots Navigation -->
          <div class="dots-navigation">
            <button *ngFor="let slide of slides; let i = index"
                    class="dot"
                    [class.active]="i === currentSlide"
                    (click)="goToSlide(i)"
                    [attr.aria-label]="'Go to slide ' + (i + 1)">
            </button>
            <button class="pause-button" (click)="toggleAutoplay()" [attr.aria-label]="isPlaying ? 'Pause' : 'Play'">
              <svg *ngIf="isPlaying" width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                <rect x="3" y="2" width="4" height="12" rx="1"/>
                <rect x="9" y="2" width="4" height="12" rx="1"/>
              </svg>
              <svg *ngIf="!isPlaying" width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                <path d="M4 2L13 8L4 14V2Z"/>
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .hero-slider {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      padding: 3rem 0;
      overflow: hidden;

      @media (max-width: 768px) {
        padding: 2rem 0;
      }
    }

    .container {
      max-width: 1280px;
      margin: 0 auto;
      padding: 0 1.5rem;

      @media (max-width: 768px) {
        padding: 0 1rem;
      }
    }

    .slider-wrapper {
      position: relative;
      overflow: hidden;
      border-radius: 20px;
      box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
    }

    .slides {
      display: flex;
      transition: transform 0.6s cubic-bezier(0.4, 0, 0.2, 1);
    }

    .slide {
      min-width: 100%;
      padding: 4rem 3rem;

      @media (max-width: 768px) {
        padding: 2.5rem 1.5rem;
      }
    }

    .slide-content {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 3rem;
      max-width: 1200px;
      margin: 0 auto;

      @media (max-width: 968px) {
        flex-direction: column;
        text-align: center;
        gap: 2rem;
      }
    }

    .text-content {
      flex: 1;
      color: white;
    }

    .slide-title {
      font-size: 3.5rem;
      font-weight: 800;
      margin-bottom: 1rem;
      line-height: 1.1;

      @media (max-width: 968px) {
        font-size: 2.5rem;
      }

      @media (max-width: 576px) {
        font-size: 2rem;
      }
    }

    .slide-subtitle {
      font-size: 2rem;
      font-weight: 600;
      margin-bottom: 1.5rem;
      opacity: 0.95;

      @media (max-width: 968px) {
        font-size: 1.5rem;
      }

      @media (max-width: 576px) {
        font-size: 1.25rem;
      }
    }

    .slide-description {
      font-size: 1.125rem;
      line-height: 1.7;
      margin-bottom: 2rem;
      opacity: 0.9;

      @media (max-width: 576px) {
        font-size: 1rem;
      }
    }

    .cta-button {
      display: inline-block;
      background: white;
      color: #667eea;
      padding: 1rem 2.5rem;
      border-radius: 50px;
      font-weight: 700;
      font-size: 1.125rem;
      text-decoration: none;
      transition: all 0.3s ease;
      box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);

      &:hover {
        transform: translateY(-3px);
        box-shadow: 0 8px 25px rgba(0, 0, 0, 0.3);
      }

      @media (max-width: 576px) {
        padding: 0.875rem 2rem;
        font-size: 1rem;
      }
    }

    .image-content {
      flex: 1;
      display: flex;
      justify-content: center;
      align-items: center;

      img {
        max-width: 100%;
        height: auto;
        border-radius: 12px;
        box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2);
      }
    }

    .nav-arrow {
      position: absolute;
      top: 50%;
      transform: translateY(-50%);
      background: rgba(255, 255, 255, 0.9);
      border: none;
      width: 48px;
      height: 48px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      transition: all 0.3s ease;
      z-index: 10;
      color: #667eea;

      &:hover {
        background: white;
        transform: translateY(-50%) scale(1.1);
      }

      &.prev {
        left: 1.5rem;
      }

      &.next {
        right: 1.5rem;
      }

      @media (max-width: 768px) {
        width: 40px;
        height: 40px;

        &.prev {
          left: 0.5rem;
        }

        &.next {
          right: 0.5rem;
        }
      }
    }

    .dots-navigation {
      position: absolute;
      bottom: 2rem;
      left: 50%;
      transform: translateX(-50%);
      display: flex;
      gap: 0.75rem;
      align-items: center;

      @media (max-width: 576px) {
        bottom: 1rem;
        gap: 0.5rem;
      }
    }

    .dot {
      width: 12px;
      height: 12px;
      border-radius: 50%;
      border: 2px solid white;
      background: transparent;
      cursor: pointer;
      transition: all 0.3s ease;
      padding: 0;

      &.active {
        background: white;
        width: 32px;
        border-radius: 6px;
      }

      &:hover {
        background: rgba(255, 255, 255, 0.5);
      }
    }

    .pause-button {
      background: rgba(255, 255, 255, 0.9);
      border: none;
      width: 32px;
      height: 32px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      margin-left: 0.5rem;
      color: #667eea;
      transition: all 0.3s ease;

      &:hover {
        background: white;
        transform: scale(1.1);
      }
    }
  `]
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
  template: `
    <section class="services-grid">
      <div class="container">
        <h2 class="section-title">সব আর্থিক সলিউশন এক প্ল্যাটফর্মে</h2>
        
        <div class="services-wrapper">
          <div *ngFor="let service of services" class="service-card">
            <div class="card-image">
              <img [src]="service.image" [alt]="service.title" />
              <div class="icon-overlay">
                <img [src]="service.icon" alt="" class="service-icon" />
              </div>
            </div>
            <div class="card-content">
              <h3 class="card-title">{{ service.title }}</h3>
              <p class="card-description">{{ service.description }}</p>
              <a [href]="service.link" class="read-more">
                বিস্তারিত জানুন
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path d="M7 4L13 10L7 16" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .services-grid {
      padding: 5rem 0;
      background: linear-gradient(180deg, #f8f9fa 0%, #ffffff 100%);

      @media (max-width: 768px) {
        padding: 3rem 0;
      }
    }

    .container {
      max-width: 1280px;
      margin: 0 auto;
      padding: 0 1.5rem;

      @media (max-width: 768px) {
        padding: 0 1rem;
      }
    }

    .section-title {
      text-align: center;
      font-size: 2.5rem;
      font-weight: 800;
      margin-bottom: 3rem;
      color: #1a202c;

      @media (max-width: 768px) {
        font-size: 1.75rem;
        margin-bottom: 2rem;
      }
    }

    .services-wrapper {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 2rem;

      @media (max-width: 576px) {
        grid-template-columns: 1fr;
        gap: 1.5rem;
      }
    }

    .service-card {
      background: white;
      border-radius: 16px;
      overflow: hidden;
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
      transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
      cursor: pointer;

      &:hover {
        transform: translateY(-8px);
        box-shadow: 0 12px 40px rgba(0, 0, 0, 0.15);

        .card-image img {
          transform: scale(1.1);
        }

        .icon-overlay {
          transform: scale(1.1) rotate(5deg);
        }
      }
    }

    .card-image {
      position: relative;
      height: 250px;
      overflow: hidden;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);

      img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        transition: transform 0.6s ease;
      }

      @media (max-width: 576px) {
        height: 200px;
      }
    }

    .icon-overlay {
      position: absolute;
      bottom: -30px;
      right: 20px;
      width: 80px;
      height: 80px;
      background: white;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
      transition: transform 0.4s ease;

      @media (max-width: 576px) {
        width: 70px;
        height: 70px;
        bottom: -25px;
      }
    }

    .service-icon {
      width: 45px;
      height: 45px;
      object-fit: contain;

      @media (max-width: 576px) {
        width: 40px;
        height: 40px;
      }
    }

    .card-content {
      padding: 2.5rem 2rem 2rem;

      @media (max-width: 576px) {
        padding: 2rem 1.5rem 1.5rem;
      }
    }

    .card-title {
      font-size: 1.5rem;
      font-weight: 700;
      margin-bottom: 1rem;
      color: #1a202c;

      @media (max-width: 576px) {
        font-size: 1.25rem;
      }
    }

    .card-description {
      font-size: 1rem;
      line-height: 1.7;
      color: #4a5568;
      margin-bottom: 1.5rem;

      @media (max-width: 576px) {
        font-size: 0.95rem;
      }
    }

    .read-more {
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      color: #e91e63;
      font-weight: 600;
      text-decoration: none;
      transition: all 0.3s ease;

      svg {
        transition: transform 0.3s ease;
      }

      &:hover {
        gap: 0.75rem;

        svg {
          transform: translateX(4px);
        }
      }
    }
  `]
})
export class ServicesGridComponent {
  services: Service[] = [
    {
      title: 'পেমেন্ট',
      description: 'সারাদেশে অনলাইন এবং QR স্ক্যান করে, সবচেয়ে দ্রুত পেমেন্ট করুন বিকাশ-এ',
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
      description: 'টাকা পাঠান বিকাশ থেকে যেকোনো নাম্বারে, মুহূর্তেই',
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
  template: `
    <section class="icon-services">
      <div class="container">
        <h2 class="section-title">বিকাশ-এর সার্ভিস সম্পর্কে আরো জানুন</h2>
        
        <div class="carousel-wrapper">
          <button class="carousel-arrow prev" (click)="scroll('left')" aria-label="Previous">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M15 18L9 12L15 6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
            </svg>
          </button>

          <div class="services-carousel" #carousel>
            <a *ngFor="let service of iconServices" 
               [href]="service.link" 
               class="service-item"
               [style.--item-color]="service.color">
              <div class="icon-wrapper">
                <img [src]="service.icon" [alt]="service.name" />
              </div>
              <span class="service-name">{{ service.name }}</span>
            </a>
          </div>

          <button class="carousel-arrow next" (click)="scroll('right')" aria-label="Next">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M9 18L15 12L9 6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
            </svg>
          </button>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .icon-services {
      padding: 5rem 0;
      background: white;

      @media (max-width: 768px) {
        padding: 3rem 0;
      }
    }

    .container {
      max-width: 1280px;
      margin: 0 auto;
      padding: 0 1.5rem;

      @media (max-width: 768px) {
        padding: 0 1rem;
      }
    }

    .section-title {
      text-align: center;
      font-size: 2.5rem;
      font-weight: 800;
      margin-bottom: 3rem;
      color: #1a202c;

      @media (max-width: 768px) {
        font-size: 1.75rem;
        margin-bottom: 2rem;
      }
    }

    .carousel-wrapper {
      position: relative;
      padding: 0 60px;

      @media (max-width: 768px) {
        padding: 0 40px;
      }
    }

    .services-carousel {
      display: flex;
      gap: 2rem;
      overflow-x: auto;
      scroll-behavior: smooth;
      padding: 2rem 0;
      scrollbar-width: none;
      -ms-overflow-style: none;

      &::-webkit-scrollbar {
        display: none;
      }

      @media (max-width: 768px) {
        gap: 1.5rem;
        padding: 1.5rem 0;
      }
    }

    .service-item {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 1rem;
      min-width: 140px;
      text-decoration: none;
      transition: all 0.3s ease;

      &:hover {
        transform: translateY(-8px);

        .icon-wrapper {
          box-shadow: 0 12px 30px rgba(0, 0, 0, 0.15);
          background: var(--item-color);

          img {
            filter: brightness(0) invert(1);
          }
        }
      }

      @media (max-width: 576px) {
        min-width: 110px;
        gap: 0.75rem;
      }
    }

    .icon-wrapper {
      width: 100px;
      height: 100px;
      border-radius: 20px;
      background: linear-gradient(135deg, #f5f7fa 0%, #e9ecef 100%);
      display: flex;
      align-items: center;
      justify-content: center;
      transition: all 0.4s ease;
      box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);

      img {
        width: 55px;
        height: 55px;
        object-fit: contain;
        transition: all 0.3s ease;
      }

      @media (max-width: 576px) {
        width: 85px;
        height: 85px;

        img {
          width: 48px;
          height: 48px;
        }
      }
    }

    .service-name {
      font-size: 1rem;
      font-weight: 600;
      color: #1a202c;
      text-align: center;
      line-height: 1.3;

      @media (max-width: 576px) {
        font-size: 0.9rem;
      }
    }

    .carousel-arrow {
      position: absolute;
      top: 50%;
      transform: translateY(-50%);
      background: white;
      border: 2px solid #e2e8f0;
      width: 48px;
      height: 48px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      transition: all 0.3s ease;
      z-index: 10;
      color: #4a5568;

      &:hover {
        background: #e91e63;
        border-color: #e91e63;
        color: white;
        transform: translateY(-50%) scale(1.1);
      }

      &.prev {
        left: 0;
      }

      &.next {
        right: 0;
      }

      @media (max-width: 768px) {
        width: 40px;
        height: 40px;
      }
    }
  `]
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
      name: 'বিকাশ বাজার',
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
  template: `
    <section class="split-feature">
      <div class="feature-wrapper" [class.animated]="isAnimated">
        <div class="feature-card left" 
             [style.background]="features[0].bgColor"
             [style.color]="features[0].textColor">
          <div class="card-content">
            <h3 class="feature-title">{{ features[0].title }}</h3>
            <p class="feature-description">{{ features[0].description }}</p>
            <a [href]="features[0].link" class="feature-link">
              আরো জানুন
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M7 4L13 10L7 16" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
              </svg>
            </a>
          </div>
          <div class="card-image">
            <img [src]="features[0].image" [alt]="features[0].title" />
          </div>
        </div>

        <div class="feature-card right" 
             [style.background]="features[1].bgColor"
             [style.color]="features[1].textColor">
          <div class="card-content">
            <h3 class="feature-title">{{ features[1].title }}</h3>
            <p class="feature-description">{{ features[1].description }}</p>
            <a [href]="features[1].link" class="feature-link">
              আরো জানুন
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M7 4L13 10L7 16" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
              </svg>
            </a>
          </div>
          <div class="card-image">
            <img [src]="features[1].image" [alt]="features[1].title" />
          </div>
        </div>
      </div>

      <div class="feature-wrapper second-row" [class.animated]="isAnimated">
        <div class="feature-card left" 
             [style.background]="features[2].bgColor"
             [style.color]="features[2].textColor">
          <div class="card-content">
            <h3 class="feature-title">{{ features[2].title }}</h3>
            <p class="feature-description">{{ features[2].description }}</p>
            <a [href]="features[2].link" class="feature-link">
              আরো জানুন
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M7 4L13 10L7 16" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
              </svg>
            </a>
          </div>
          <div class="card-image">
            <img [src]="features[2].image" [alt]="features[2].title" />
          </div>
        </div>

        <div class="feature-card right" 
             [style.background]="features[3].bgColor"
             [style.color]="features[3].textColor">
          <div class="card-content">
            <h3 class="feature-title">{{ features[3].title }}</h3>
            <p class="feature-description">{{ features[3].description }}</p>
            <a [href]="features[3].link" class="feature-link">
              আরো জানুন
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M7 4L13 10L7 16" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
              </svg>
            </a>
          </div>
          <div class="card-image">
            <img [src]="features[3].image" [alt]="features[3].title" />
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .split-feature {
      padding: 5rem 0;
      background: linear-gradient(180deg, #ffffff 0%, #f8f9fa 100%);
      overflow: hidden;

      @media (max-width: 768px) {
        padding: 3rem 0;
      }
    }

    .feature-wrapper {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 2rem;
      max-width: 1400px;
      margin: 0 auto 2rem;
      padding: 0 1.5rem;
      opacity: 0;
      animation: fadeInUp 0.8s ease forwards;

      &.second-row {
        animation-delay: 0.3s;
      }

      @media (max-width: 968px) {
        grid-template-columns: 1fr;
        gap: 1.5rem;
        padding: 0 1rem;
      }
    }

    @keyframes fadeInUp {
      from {
        opacity: 0;
        transform: translateY(30px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    .feature-wrapper.animated .feature-card.left {
      animation: slideInLeft 0.8s cubic-bezier(0.4, 0, 0.2, 1) forwards;
    }

    .feature-wrapper.animated .feature-card.right {
      animation: slideInRight 0.8s cubic-bezier(0.4, 0, 0.2, 1) forwards;
    }

    @keyframes slideInLeft {
      from {
        opacity: 0;
        transform: translateX(-100px);
      }
      to {
        opacity: 1;
        transform: translateX(0);
      }
    }

    @keyframes slideInRight {
      from {
        opacity: 0;
        transform: translateX(100px);
      }
      to {
        opacity: 1;
        transform: translateX(0);
      }
    }

    .feature-card {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 2rem;
      padding: 3rem;
      border-radius: 20px;
      box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1);
      transition: all 0.4s ease;
      overflow: hidden;
      position: relative;

      &::before {
        content: '';
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: linear-gradient(135deg, rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0) 100%);
        opacity: 0;
        transition: opacity 0.4s ease;
      }

      &:hover {
        transform: translateY(-5px);
        box-shadow: 0 20px 60px rgba(0, 0, 0, 0.15);

        &::before {
          opacity: 1;
        }

        .card-image img {
          transform: scale(1.1) rotate(2deg);
        }
      }

      @media (max-width: 768px) {
        flex-direction: column;
        padding: 2rem;
        gap: 1.5rem;
      }
    }

    .card-content {
      flex: 1;
      z-index: 1;
    }

    .feature-title {
      font-size: 2rem;
      font-weight: 800;
      margin-bottom: 1rem;
      line-height: 1.2;

      @media (max-width: 768px) {
        font-size: 1.5rem;
      }
    }

    .feature-description {
      font-size: 1.125rem;
      line-height: 1.7;
      margin-bottom: 1.5rem;
      opacity: 0.95;

      @media (max-width: 768px) {
        font-size: 1rem;
      }
    }

    .feature-link {
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      font-weight: 700;
      font-size: 1.125rem;
      text-decoration: none;
      color: inherit;
      transition: gap 0.3s ease;

      &:hover {
        gap: 0.75rem;

        svg {
          transform: translateX(4px);
        }
      }

      svg {
        transition: transform 0.3s ease;
      }
    }

    .card-image {
      flex: 1;
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 1;

      img {
        max-width: 100%;
        height: auto;
        border-radius: 12px;
        transition: transform 0.6s ease;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
      }

      @media (max-width: 768px) {
        width: 100%;
      }
    }
  `]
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
      description: 'বিকাশ দিয়ে রিচার্জ করুন বিকাশ-এ মেয়াদী সাথে থাকছে বিশেষ ছাড়',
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
  template: `
    <section class="news-blog">
      <div class="container">
        <div class="section-header">
          <h2 class="section-title">নতুন কী আছে বিকাশ এ</h2>
          <a href="#" class="view-all">
            সব দেখুন
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M7 4L13 10L7 16" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
            </svg>
          </a>
        </div>

        <div class="news-grid">
          <div *ngFor="let item of newsItems" class="news-card">
            <a [href]="item.link" class="card-link">
              <div class="news-image">
                <img [src]="item.image" [alt]="item.title" />
                <span class="category-badge">{{ item.category }}</span>
              </div>
              <div class="news-content">
                <h3 class="news-title">{{ item.title }}</h3>
                <div class="news-meta">
                  <span class="meta-item">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <path d="M8 14.5C11.5899 14.5 14.5 11.5899 14.5 8C14.5 4.41015 11.5899 1.5 8 1.5C4.41015 1.5 1.5 4.41015 1.5 8C1.5 11.5899 4.41015 14.5 8 14.5Z" stroke="currentColor" stroke-width="1.5"/>
                      <path d="M8 4V8L10.5 10.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
                    </svg>
                    {{ item.date }}
                  </span>
                  <span class="meta-item">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <path d="M1 8C1 8 3.5 3 8 3C12.5 3 15 8 15 8C15 8 12.5 13 8 13C3.5 13 1 8 1 8Z" stroke="currentColor" stroke-width="1.5"/>
                      <circle cx="8" cy="8" r="2" stroke="currentColor" stroke-width="1.5"/>
                    </svg>
                    {{ item.views }}
                  </span>
                </div>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .news-blog {
      padding: 5rem 0;
      background: white;

      @media (max-width: 768px) {
        padding: 3rem 0;
      }
    }

    .container {
      max-width: 1280px;
      margin: 0 auto;
      padding: 0 1.5rem;

      @media (max-width: 768px) {
        padding: 0 1rem;
      }
    }

    .section-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 3rem;

      @media (max-width: 768px) {
        margin-bottom: 2rem;
      }
    }

    .section-title {
      font-size: 2.5rem;
      font-weight: 800;
      color: #1a202c;

      @media (max-width: 768px) {
        font-size: 1.75rem;
      }
    }

    .view-all {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      color: #e91e63;
      font-weight: 600;
      font-size: 1.125rem;
      text-decoration: none;
      padding: 0.75rem 1.5rem;
      border: 2px solid #e91e63;
      border-radius: 50px;
      transition: all 0.3s ease;

      &:hover {
        background: #e91e63;
        color: white;
        transform: translateX(4px);

        svg {
          transform: translateX(4px);
        }
      }

      svg {
        transition: transform 0.3s ease;
      }

      @media (max-width: 768px) {
        font-size: 0.95rem;
        padding: 0.6rem 1.25rem;
      }
    }

    .news-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
      gap: 2rem;

      @media (max-width: 768px) {
        grid-template-columns: 1fr;
        gap: 1.5rem;
      }
    }

    .news-card {
      background: white;
      border-radius: 16px;
      overflow: hidden;
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
      transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);

      &:hover {
        transform: translateY(-8px);
        box-shadow: 0 12px 40px rgba(0, 0, 0, 0.15);

        .news-image img {
          transform: scale(1.1);
        }

        .category-badge {
          transform: translateY(-4px);
        }
      }
    }

    .card-link {
      text-decoration: none;
      color: inherit;
      display: block;
    }

    .news-image {
      position: relative;
      height: 250px;
      overflow: hidden;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);

      img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        transition: transform 0.6s ease;
      }

      @media (max-width: 576px) {
        height: 200px;
      }
    }

    .category-badge {
      position: absolute;
      top: 1rem;
      left: 1rem;
      background: rgba(233, 30, 99, 0.95);
      color: white;
      padding: 0.5rem 1rem;
      border-radius: 50px;
      font-size: 0.875rem;
      font-weight: 600;
      transition: transform 0.3s ease;
      backdrop-filter: blur(10px);
    }

    .news-content {
      padding: 1.5rem;
    }

    .news-title {
      font-size: 1.25rem;
      font-weight: 700;
      color: #1a202c;
      margin-bottom: 1rem;
      line-height: 1.4;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;

      @media (max-width: 576px) {
        font-size: 1.125rem;
      }
    }

    .news-meta {
      display: flex;
      align-items: center;
      gap: 1.5rem;
    }

    .meta-item {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      font-size: 0.875rem;
      color: #718096;

      svg {
        color: #cbd5e0;
      }
    }
  `]
})
export class NewsBlogSectionComponent {
  newsItems: NewsItem[] = [
    {
      title: 'আন্তর্জাতিক ক্লাউডেরা ভেটা ইনোপ্যাট অ্যাওয়ার্ডস পেলো বিকাশ',
      date: 'পোস্ট তারিখ ০৭ ডিসেম্বর ২০২৫',
      views: '২ মিনিটের পাঠ্য',
      image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&h=400&fit=crop',
      link: '#',
      category: 'পুরস্কার'
    },
    {
      title: 'টানা ষষ্ঠবারের মেজো দেশের সবচেয়ে সেরা ব্র্যান্ড বিকাশ',
      date: 'পোস্ট তারিখ ০৯ জানুয়ারি ২০২৫',
      views: '৩ মিনিটের পাঠ্য',
      image: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=600&h=400&fit=crop',
      link: '#',
      category: 'সংবাদ'
    },
    {
      title: 'ফিনটেক পাইওনিয়ার-এর সম্মানা পেলো বিকাশ',
      date: 'পোস্ট তারিখ ১৯ আগষ্ট ২০২৫',
      views: '১৫ মিনিটের পাঠ্য',
      image: 'https://images.unsplash.com/photo-1556761175-b413da4baf72?w=600&h=400&fit=crop',
      link: '#',
      category: 'অর্জন'
    }
  ];
}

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
  template: `
    <section class="point-finder">
      <div class="container">
        <div class="content-wrapper">
          <div class="text-section">
            <h2 class="section-title">দারুণ সব বিকাশ অফার নিন</h2>
            <p class="section-description">
              পেমেন্ট বিকাশ করে আকর্ষণীয় ক্যাশব্যাক ও ডিসকাউন্ট অফার নিন
            </p>
            <a href="#" class="cta-button">
              আরো অফার দেখুন
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M7 4L13 10L7 16" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
              </svg>
            </a>
          </div>

          <div class="cards-grid">
            <div *ngFor="let point of pointTypes" class="point-card">
              <div class="card-image">
                <img [src]="point.image" [alt]="point.title" />
              </div>
              <div class="card-content">
                <div class="icon-wrapper">
                  <img [src]="point.icon" [alt]="" class="point-icon" />
                </div>
                <h3 class="card-title">{{ point.title }}</h3>
                <p class="card-description">{{ point.description }}</p>
              </div>
            </div>
          </div>
        </div>

        <div class="point-types-grid">
          <div *ngFor="let type of serviceTypes" class="service-type-card">
            <div class="type-icon">
              <img [src]="type.icon" [alt]="type.title" />
            </div>
            <h4 class="type-title">{{ type.title }}</h4>
            <p class="type-description">{{ type.description }}</p>
            <a [href]="type.link" class="type-link">বিস্তারিত</a>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .point-finder {
      padding: 5rem 0;
      background: linear-gradient(180deg, #fef3f8 0%, #ffffff 100%);

      @media (max-width: 768px) {
        padding: 3rem 0;
      }
    }

    .container {
      max-width: 1280px;
      margin: 0 auto;
      padding: 0 1.5rem;

      @media (max-width: 768px) {
        padding: 0 1rem;
      }
    }

    .content-wrapper {
      display: grid;
      grid-template-columns: 1fr 1.5fr;
      gap: 3rem;
      margin-bottom: 4rem;
      align-items: center;

      @media (max-width: 968px) {
        grid-template-columns: 1fr;
        gap: 2rem;
        margin-bottom: 3rem;
      }
    }

    .text-section {
      @media (max-width: 968px) {
        text-align: center;
      }
    }

    .section-title {
      font-size: 2.5rem;
      font-weight: 800;
      color: #1a202c;
      margin-bottom: 1rem;
      line-height: 1.2;

      @media (max-width: 768px) {
        font-size: 1.75rem;
      }
    }

    .section-description {
      font-size: 1.125rem;
      color: #4a5568;
      line-height: 1.7;
      margin-bottom: 2rem;

      @media (max-width: 768px) {
        font-size: 1rem;
      }
    }

    .cta-button {
      display: inline-flex;
      align-items: center;
      gap: 0.75rem;
      background: #e91e63;
      color: white;
      padding: 1rem 2rem;
      border-radius: 50px;
      font-weight: 700;
      font-size: 1.125rem;
      text-decoration: none;
      transition: all 0.3s ease;
      box-shadow: 0 4px 15px rgba(233, 30, 99, 0.3);

      &:hover {
        background: #c2185b;
        transform: translateY(-3px);
        box-shadow: 0 8px 25px rgba(233, 30, 99, 0.4);
        gap: 1rem;

        svg {
          transform: translateX(4px);
        }
      }

      svg {
        transition: transform 0.3s ease;
      }

      @media (max-width: 768px) {
        font-size: 1rem;
        padding: 0.875rem 1.75rem;
      }
    }

    .cards-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 1.5rem;

      @media (max-width: 576px) {
        grid-template-columns: 1fr;
      }
    }

    .point-card {
      background: white;
      border-radius: 16px;
      overflow: hidden;
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
      transition: all 0.4s ease;

      &:hover {
        transform: translateY(-8px) scale(1.02);
        box-shadow: 0 12px 40px rgba(0, 0, 0, 0.15);

        .card-image img {
          transform: scale(1.15);
        }
      }
    }

    .card-image {
      height: 150px;
      overflow: hidden;
      background: linear-gradient(135deg, #e91e63 0%, #f06292 100%);

      img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        transition: transform 0.6s ease;
      }
    }

    .card-content {
      padding: 1.5rem;
      text-align: center;
      position: relative;
    }

    .icon-wrapper {
      position: absolute;
      top: -30px;
      left: 50%;
      transform: translateX(-50%);
      width: 60px;
      height: 60px;
      background: white;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
    }

    .point-icon {
      width: 35px;
      height: 35px;
      object-fit: contain;
    }

    .card-title {
      font-size: 1.25rem;
      font-weight: 700;
      color: #1a202c;
      margin: 2rem 0 0.5rem;
    }

    .card-description {
      font-size: 0.95rem;
      color: #718096;
      line-height: 1.5;
    }

    .point-types-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 2rem;

      @media (max-width: 576px) {
        grid-template-columns: 1fr;
        gap: 1.5rem;
      }
    }

    .service-type-card {
      background: white;
      padding: 2rem;
      border-radius: 16px;
      text-align: center;
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
      transition: all 0.4s ease;
      border: 2px solid transparent;

      &:hover {
        transform: translateY(-5px);
        box-shadow: 0 12px 40px rgba(0, 0, 0, 0.12);
        border-color: #e91e63;

        .type-icon img {
          transform: scale(1.15) rotate(5deg);
        }
      }
    }

    .type-icon {
      width: 80px;
      height: 80px;
      margin: 0 auto 1.5rem;
      background: linear-gradient(135deg, #fce4ec 0%, #f8bbd0 100%);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;

      img {
        width: 50px;
        height: 50px;
        object-fit: contain;
        transition: transform 0.4s ease;
      }
    }

    .type-title {
      font-size: 1.25rem;
      font-weight: 700;
      color: #1a202c;
      margin-bottom: 0.75rem;
    }

    .type-description {
      font-size: 0.95rem;
      color: #718096;
      line-height: 1.6;
      margin-bottom: 1rem;
    }

    .type-link {
      display: inline-block;
      color: #e91e63;
      font-weight: 600;
      text-decoration: none;
      padding: 0.5rem 1.5rem;
      border: 2px solid #e91e63;
      border-radius: 50px;
      transition: all 0.3s ease;

      &:hover {
        background: #e91e63;
        color: white;
      }
    }
  `]
})
export class PointFinderSectionComponent {
  pointTypes: PointType[] = [
    {
      title: 'এজেন্ট পয়েন্ট',
      description: 'সারাদেশের সবচেয়ে এজেন্ট পয়েন্টের তালিকা',
      icon: 'https://api.iconify.design/mdi/account-network.svg?color=%23e91e63&width=35',
      image: 'https://images.unsplash.com/photo-1556740758-90de374c12ad?w=400&h=250&fit=crop',
      link: '#'
    },
    {
      title: 'এটিএম ক্যাশ আউট পয়েন্ট',
      description: 'ক্যাশ আউট করা যায় এমন পার্টনার ব্যাংকের তালিকা',
      icon: 'https://api.iconify.design/mdi/atm.svg?color=%2316a34a&width=35',
      image: 'https://images.unsplash.com/photo-1541354329998-f4d9a9f9297f?w=400&h=250&fit=crop',
      link: '#'
    },
    {
      title: 'গ্রাহক সেবা পয়েন্ট',
      description: 'সারাদেশের গ্রাহক সেবা কেন্দ্রসমূহের তালিকা',
      icon: 'https://api.iconify.design/mdi/headset.svg?color=%232196f3&width=35',
      image: 'https://images.unsplash.com/photo-1553877522-43269d4ea984?w=400&h=250&fit=crop',
      link: '#'
    },
    {
      title: 'বিকাশ মার্চেন্ট',
      description: 'সারাদেশের বেসরকারি মার্চেন্ট বিকাশ পয়েন্ট গ্রহণ করে তাদের তালিকা',
      icon: 'https://api.iconify.design/mdi/storefront.svg?color=%23f59e0b&width=35',
      image: 'https://images.unsplash.com/photo-1555421689-491a97ff2040?w=400&h=250&fit=crop',
      link: '#'
    }
  ];

  serviceTypes: PointType[] = [
    {
      title: 'প্রাঙ্ক সেবা পয়েন্ট',
      description: 'সারাদেশের গ্রাহক সেবা কেন্দ্রসমূহের তালিকা',
      icon: 'https://api.iconify.design/mdi/bank.svg?color=%23e91e63&width=50',
      image: '',
      link: '#'
    },
    {
      title: 'বিকাশ মার্চেন্ট',
      description: 'সারাদেশের বেসরকারি মার্চেন্ট বিকাশ পয়েন্ট গ্রহণ করে তাদের তালিকা',
      icon: 'https://api.iconify.design/mdi/store.svg?color=%2316a34a&width=50',
      image: '',
      link: '#'
    }
  ];
}


