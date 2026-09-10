import {
  Component,
  ElementRef,
  AfterViewInit,
  OnDestroy,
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
  photoUrl = 'emad.jpeg';

  contactInfo = [
    { icon: 'pi pi-envelope', value: 'emad.elqassas.1@gmail.com' },
    { icon: 'pi pi-phone', value: '+20 122 704 8747' },
    { icon: 'pi pi-map-marker', value: 'Alexandria, Egypt' },
  ];

  private observer?: IntersectionObserver;

  constructor(private hostRef: ElementRef<HTMLElement>) { }

  ngAfterViewInit(): void {
    const revealElements =
      this.hostRef.nativeElement.querySelectorAll<HTMLElement>('.reveal');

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

    revealElements.forEach((el) => this.observer?.observe(el));
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}