import { Component, AfterViewInit, OnDestroy, ElementRef, ViewChildren, QueryList } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Skill {
  name: string;
  color: string;
  isNew?: boolean;
  badge?: string;
  iconClass?: string;   // for font-awesome icons
  iconImg?: string;     // for image-based icons
}

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './skills.html',
  styleUrl: './skills.scss'
})
export class SkillsComponent implements AfterViewInit, OnDestroy {
  @ViewChildren('revealEl') revealElements!: QueryList<ElementRef<HTMLElement>>;

  skills: Skill[] = [
    { name: 'HTML', color: '#e34f26', iconClass: 'fa-brands fa-html5' },
    { name: 'CSS', color: '#264de4', iconClass: 'fa-brands fa-css3-alt' },
    { name: 'Bootstrap', color: '#7532fa', iconClass: 'fa-brands fa-bootstrap' },
    { name: 'JavaScript', color: '#f7df1e', iconClass: 'fa-brands fa-js' },
    { name: 'TypeScript', color: '#3178c6', iconClass: 'fa-brands fa-typescript' },
    { name: 'SCSS', color: '#cf649a', iconClass: 'fa-brands fa-sass' },
    { name: 'Angular', color: '#dd0031', iconClass: 'fa-brands fa-angular' },
    { name: 'PrimeNG', color: '#c3002f', iconClass: 'pi pi-prime' },
    { name: 'RxJS', color: '#b7178c', iconClass: 'fa-solid fa-arrows-turn-to-dots' },
    { name: 'NGRX', color: '#a51e9c', iconImg: 'ngrx-logo.svg' },
    { name: 'Jasmine', color: '#8a4182', iconImg: 'Jasmine.svg' },
    { name: 'Manual Testing', color: '#43e6b5', iconClass: 'fa-solid fa-clipboard-check', badge: 'expert' },
    { name: 'API Testing', color: '#ff6c37', iconClass: 'fa-solid fa-plug', badge: 'expert' },
    { name: 'Test Case Design', color: '#7c5cff', iconClass: 'fa-solid fa-list-check' },
    { name: 'Bug Tracking & QA', color: '#ff6b6b', iconClass: 'fa-solid fa-bug' },
    { name: 'Regression Testing', color: '#38bdf8', iconClass: 'fa-solid fa-shield-halved' },
    { name: 'Performance Optimization', color: '#43e6b5', iconClass: 'fa-solid fa-gauge-high' },
    { name: 'SEO Optimization', color: '#7c5cff', iconClass: 'fa-solid fa-magnifying-glass-chart' },
    { name: 'Git', color: '#fc6d26', iconClass: 'fa-brands fa-git-alt' },
    { name: 'GitHub', color: '#8b949e', iconClass: 'fa-brands fa-github' },
  ];

  private observer?: IntersectionObserver;

  ngAfterViewInit(): void {
    this.observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            this.observer?.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    this.revealElements.forEach((el) => this.observer?.observe(el.nativeElement));
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }

  onCardMouseMove(event: MouseEvent, card: HTMLElement): void {
    const rect = card.getBoundingClientRect();
    card.style.setProperty('--mx', `${event.clientX - rect.left}px`);
    card.style.setProperty('--my', `${event.clientY - rect.top}px`);
  }
}