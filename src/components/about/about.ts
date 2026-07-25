import {
  Component,
  ElementRef,
  AfterViewInit,
  OnDestroy,
  ViewChildren,
  QueryList,
} from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './about.html',
  styleUrl: './about.scss'
})
export class About implements AfterViewInit, OnDestroy {
  @ViewChildren('revealEl') revealElements!: QueryList<ElementRef<HTMLElement>>;

  photoUrl = 'emad.jpeg';

  contactInfo = [
    { icon: 'pi pi-envelope', value: 'emad.elqassas.1@gmail.com' },
    { icon: 'pi pi-phone', value: '+20 122 704 8747' },
    { icon: 'pi pi-map-marker', value: 'Alexandria, Egypt' },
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
}