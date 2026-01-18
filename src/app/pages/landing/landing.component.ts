import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Feature {
  icon: string;
  title: string;
  description: string;
}

interface Testimonial {
  name: string;
  role: string;
  avatar: string;
  text: string;
  rating: number;
}

interface Service {
  icon: string;
  name: string;
  description: string;
}

@Component({
  selector: 'app-landing',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './landing.component.html',
  styleUrls: ['./landing.component.scss']
})
export class LandingComponent implements OnInit, OnDestroy {
  currentSlide = 0;
  intervalId: any;

  // Dummy data - will come from backend
  features: Feature[] = [
    {
      icon: '📱',
      title: 'Easy to Use',
      description: 'Simple and intuitive interface for seamless transactions'
    },
    {
      icon: '🔒',
      title: 'Secure & Safe',
      description: 'Bank-grade security to protect your money and data'
    },
    {
      icon: '⚡',
      title: 'Instant Transfer',
      description: 'Send and receive money in seconds, 24/7'
    },
    {
      icon: '🌐',
      title: 'Wide Network',
      description: 'Connected with thousands of merchants nationwide'
    }
  ];

  testimonials: Testimonial[] = [
    {
      name: 'Ahmed Rahman',
      role: 'Business Owner',
      avatar: '👨‍💼',
      text: 'TAP has transformed how I manage my business payments. Fast, secure, and reliable!',
      rating: 5
    },
    {
      name: 'Fatima Khan',
      role: 'Freelancer',
      avatar: '👩‍💻',
      text: 'The easiest way to receive payments from clients. Highly recommended!',
      rating: 5
    },
    {
      name: 'Karim Hassan',
      role: 'Student',
      avatar: '👨‍🎓',
      text: 'Perfect for paying tuition fees and shopping online. Love the cashback offers!',
      rating: 5
    }
  ];

  services: Service[] = [
    {
      icon: '💸',
      name: 'Send Money',
      description: 'Transfer money to anyone instantly'
    },
    {
      icon: '💰',
      name: 'Cash Out',
      description: 'Withdraw cash from any agent'
    },
    {
      icon: '💳',
      name: 'Make Payment',
      description: 'Pay at thousands of merchants'
    },
    {
      icon: '📱',
      name: 'Mobile Recharge',
      description: 'Recharge your mobile in seconds'
    },
    {
      icon: '📄',
      name: 'Pay Bills',
      description: 'Pay utility bills hassle-free'
    },
    {
      icon: '🔄',
      name: 'Fund Transfer',
      description: 'Transfer to bank accounts'
    }
  ];

  stats = [
    { value: '10M+', label: 'Active Users' },
    { value: '50K+', label: 'Agents' },
    { value: '100K+', label: 'Merchants' },
    { value: '24/7', label: 'Support' }
  ];

  ngOnInit(): void {
    this.startSlideshow();
  }

  ngOnDestroy(): void {
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
  }

  startSlideshow(): void {
    this.intervalId = setInterval(() => {
      this.nextSlide();
    }, 5000);
  }

  nextSlide(): void {
    this.currentSlide = (this.currentSlide + 1) % this.testimonials.length;
  }

  prevSlide(): void {
    this.currentSlide = this.currentSlide === 0 ? this.testimonials.length - 1 : this.currentSlide - 1;
  }

  goToSlide(index: number): void {
    this.currentSlide = index;
  }

  getStars(rating: number): number[] {
    return Array(rating).fill(0);
  }
}