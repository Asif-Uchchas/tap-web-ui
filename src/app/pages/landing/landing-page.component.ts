import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HeroSliderComponent } from '../../components/hero-slider/hero-slider.component';
import { ServicesGridComponent } from '../../components/services-grid/services-grid.component';
import { IconServicesCarouselComponent } from '../../components/icon-services-carousel/icon-services-carousel.component';
import { SplitFeatureSectionComponent } from '../../components/split-feature-section/split-feature-section.component';
import { NewsBlogSectionComponent } from '../../components/news-blog-section/news-blog-section.component';
import { PointFinderSectionComponent } from '../../components/point-finder-section/point-finder-section.component';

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
  templateUrl: './landing-page.component.html',
  styleUrls: ['./landing-page.component.scss']
})
export class LandingPageComponent {}