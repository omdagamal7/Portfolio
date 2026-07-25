import {
  Component, ElementRef, HostListener, signal, ViewChild, ViewChildren,
  QueryList, AfterViewInit, OnDestroy, effect
} from '@angular/core';
import { CommonModule } from '@angular/common';

interface NavLink {
  href: string;
  label: string;
}

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss'
})
export class Navbar implements AfterViewInit, OnDestroy {
  @ViewChild('navLinksList') navLinksList!: ElementRef<HTMLUListElement>;
  @ViewChild('indicator') indicator!: ElementRef<HTMLSpanElement>;
  @ViewChildren('navItem') navItems!: QueryList<ElementRef<HTMLLIElement>>;

  navLinks: NavLink[] = [
    { href: 'home', label: 'Home' },
    { href: 'about', label: 'About' },
    { href: 'skills', label: 'Skills' },
    { href: 'portfolio', label: 'Portfolio' },
  ];

  theme = signal<'dark' | 'light'>('dark');
  activeSection = signal('home');
  isScrolled = signal(false);

  private resizeObserver?: ResizeObserver;

  constructor() {
    effect(() => {
      const active = this.activeSection();
      if (this.navItems?.length) {
        this.moveIndicator(active);
      }
    });
  }

  ngAfterViewInit(): void {
    const saved = (localStorage.getItem('portfolio-theme') as 'dark' | 'light') || 'dark';
    this.applyTheme(saved);

    requestAnimationFrame(() => {
      requestAnimationFrame(() => this.moveIndicator(this.activeSection()));
    });

    if (this.navLinksList?.nativeElement) {
      this.resizeObserver = new ResizeObserver(() => {
        requestAnimationFrame(() => {
          this.moveIndicator(this.activeSection());
        });
      });
      this.resizeObserver.observe(this.navLinksList.nativeElement);
    }
  }



  private moveIndicator(href: string): void {
    const index = this.navLinks.findIndex(l => l.href === href);
    if (index === -1 || !this.navItems) return;

    const itemsArray = this.navItems.toArray();
    const targetLi = itemsArray[index]?.nativeElement;
    const targetAnchor = targetLi?.querySelector('a') as HTMLAnchorElement;
    const indicatorEl = this.indicator?.nativeElement;

    if (!targetAnchor || !indicatorEl || !targetLi) return;

    const offsetLeft = targetLi.offsetLeft;
    const width = targetAnchor.offsetWidth;

    if (window.innerWidth < 580) {
      console.log('window.innerWidth: ', window.innerWidth);
      if (targetLi.innerHTML.includes('home')) {
        indicatorEl.style.transform = `translateX(${offsetLeft}px)`;
        indicatorEl.style.width = `${width}px`;
      } else {
        indicatorEl.style.transform = `translateX(${offsetLeft}px)`;
        indicatorEl.style.width = `${width}px`;
      }
    } else {
      if (targetLi.innerHTML.includes('home')) {
        indicatorEl.style.transform = `translateX(${offsetLeft + 4}px)`;
        indicatorEl.style.width = `${width - 7}px`;
      } else {
        indicatorEl.style.transform = `translateX(${offsetLeft}px)`;
        indicatorEl.style.width = `${width}px`;
      }
    }
  }

  private applyTheme(t: 'dark' | 'light'): void {
    this.theme.set(t);
    document.documentElement.setAttribute('data-theme', t);
    try {
      localStorage.setItem('portfolio-theme', t);
    } catch { }
  }

  toggleTheme(): void {
    this.applyTheme(this.theme() === 'light' ? 'dark' : 'light');
  }

  @HostListener('window:scroll')
  onScroll(): void {
    this.isScrolled.set(window.scrollY > 40);

    const sections = document.querySelectorAll<HTMLElement>('section[id]');
    let current = '';
    sections.forEach(sec => {
      if (window.scrollY >= sec.offsetTop - 120) current = sec.id;
    });
    if (current) this.activeSection.set(current);
  }


  ngOnDestroy(): void {
    this.resizeObserver?.disconnect();
  }
}