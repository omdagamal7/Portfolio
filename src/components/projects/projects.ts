import { Component, AfterViewInit, OnDestroy, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';

interface PortfolioItem {
  category: 'app' | 'game' | 'misc';
  img: string;
  alt: string;
  link: string;
  type: string;
  title: string;
}

type FilterType = 'all' | 'app' | 'game' | 'misc';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './projects.html',
  styleUrls: ['./projects.scss']
})
export class Projects implements AfterViewInit, OnDestroy {
  private observer?: IntersectionObserver;

  activeFilter: FilterType = 'all';



  filters: { label: string; value: FilterType }[] = [
    { label: 'All', value: 'all' },
    { label: 'Apps', value: 'app' },
    { label: 'Games', value: 'game' },
    { label: 'Misc', value: 'misc' }
  ];

  items: PortfolioItem[] = [
    {
      category: 'game',
      img: 'card4games.png',
      alt: 'E-commerce APP',
      link: 'https://card4games.com',
      title: 'Card4Games',
      type: 'Landing Page'
    },
    {
      category: 'app',
      img: 'e-commerce.png',
      alt: 'E-commerce',
      link: 'https://e-commerce-chi-neon.vercel.app/',
      type: 'Web App',
      title: 'E-Commerce Store'
    },
    {
      category: 'game',
      img: 'gameOver.png',
      alt: 'Game Over',
      link: 'https://omdagamal7.github.io/Game-over/',
      type: 'Landing Page',
      title: 'Game Over'
    },
    {
      category: 'app',
      img: 'mealify.png',
      alt: 'Mealify',
      link: 'https://omdagamal7.github.io/mealify/',
      type: 'Web App',
      title: 'Mealify'
    },
    {
      category: 'misc',
      img: 'larry.png',
      alt: 'Exam',
      link: 'https://omdagamal7.github.io/Exam/',
      type: 'Practice',
      title: 'Exam'
    },
    {
      category: 'app',
      img: 'weather.png',
      alt: 'Weather',
      link: 'https://omdagamal7.github.io/weather/',
      type: 'Web App',
      title: 'Weather'
    },
    {
      category: 'misc',
      img: 'devfolio.png',
      alt: 'Devfolio',
      link: 'https://dev-folio-rho.vercel.app/',
      type: 'Portfolio',
      title: 'Devfolio'
    }
  ];

  constructor(private el: ElementRef<HTMLElement>) { }

  get filteredItems(): PortfolioItem[] {
    if (this.activeFilter === 'all') return this.items;
    return this.items.filter(item => item.category === this.activeFilter);
  }

  setFilter(filter: FilterType): void {
    this.activeFilter = filter;
    setTimeout(() => this.observeCards(), 0);
  }

  ngAfterViewInit(): void {
    this.observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            this.observer?.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    this.observeCards();
  }

  private observeCards(): void {
    const cards = this.el.nativeElement.querySelectorAll('.reveal:not(.in)');
    cards.forEach(card => this.observer?.observe(card));
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}