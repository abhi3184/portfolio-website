import { Component, OnInit, OnDestroy } from '@angular/core';

interface Slide {
  image: string;
  title: string;
  subtitle: string;
}

@Component({
  selector: 'app-slider',
  templateUrl: './slider.component.html',
  styleUrls: ['./slider.component.css']
})
export class SliderComponent implements OnInit, OnDestroy {
  slides: Slide[] = [
    {
      image: 'https://images.unsplash.com/photo-1453928582365-b6ad33cbcf64?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8cG9ydGZvbGlvfGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=500',
      title: 'Crafting Modern Experiences',
      subtitle: 'Building responsive and innovative web solutions with passion.'
    },
    {
      image: 'https://media.istockphoto.com/id/1061329208/photo/devices-responsive-on-workspace-creativity-website-graphic-design.jpg?s=612x612&w=0&k=20&c=MzNSMLFkgVdGVBC4uytcnNBndZ3-e4Rsj9Tye83puRI=',
      title: 'Clean Code & Aesthetic Design',
      subtitle: 'Every line of code matters — so does every pixel.'
    },
    {
      image: 'https://images.unsplash.com/photo-1488190211105-8b0e65b80b4e?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fHBvcnRmb2xpb3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=500',
      title: 'Performance Meets Creativity',
      subtitle: 'Transforming ideas into powerful, scalable applications.'
    }
  ];

  currentIndex = 0;
  intervalId?: any;

  ngOnInit() {
    this.startAutoSlide();
  }

  startAutoSlide() {
    this.intervalId = setInterval(() => this.nextSlide(), 5000);
  }

  nextSlide() {
    this.currentIndex = (this.currentIndex + 1) % this.slides.length;
  }

  prevSlide() {
    this.currentIndex =
      (this.currentIndex - 1 + this.slides.length) % this.slides.length;
  }

  ngOnDestroy() {
    clearInterval(this.intervalId);
  }
}
