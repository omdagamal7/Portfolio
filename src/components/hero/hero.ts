import { Component, OnInit, OnDestroy, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

type TokenType = 'key' | 'var' | 'punc' | 'str' | 'fn' | 'com';

interface Token {
  text: string;
  type: TokenType;
}

interface CodeLine {
  n: number;
  tokens: Token[];
}

@Component({
  selector: 'app-hero',
  standalone: true,
  templateUrl: './hero.html',
  styleUrl: './hero.scss'
})
export class Hero implements OnInit, OnDestroy {
  resumePath = 'emad-jammal-resume.pdf';

  socialLinks = [
    { icon: 'fa-brands fa-facebook-f', url: 'https://www.facebook.com/3mad.jammal/' },
    { icon: 'pi pi-instagram', url: 'https://www.instagram.com/emad_jammall/' },
    { icon: 'pi pi-whatsapp', url: 'https://wa.me/+201227048747' },
    { icon: 'pi pi-github', url: 'https://github.com/omdagamal7' },
    { icon: 'fa-brands fa-linkedin-in', url: 'https://www.linkedin.com/in/emad-jammal-a71a52264/' },
    { icon: 'pi pi-google', url: 'mailto:emad.elqassas.1@gmail.com' },
  ];

  codeLines: CodeLine[] = [
    {
      n: 1,
      tokens: [
        { text: 'const', type: 'key' },
        { text: ' developer ', type: 'var' },
        { text: '= {', type: 'punc' },
      ],
    },
    {
      n: 2,
      tokens: [
        { text: '  name', type: 'var' },
        { text: ': ', type: 'punc' },
        { text: '"Emad Jammal"', type: 'str' },
        { text: ',', type: 'punc' },
      ],
    },
    {
      n: 3,
      tokens: [
        { text: '  role', type: 'var' },
        { text: ': ', type: 'punc' },
        { text: '"Angular Dev & QA Testing"', type: 'str' },
        { text: ',', type: 'punc' },
      ],
    },
    {
      n: 4,
      tokens: [
        { text: '  stack', type: 'var' },
        { text: ': [', type: 'punc' },
        { text: '"Angular"', type: 'str' },
        { text: ', ', type: 'punc' },
        { text: '"RxJS"', type: 'str' },
        { text: ', ', type: 'punc' },
        { text: '"TypeScript"', type: 'str' },
        { text: '],', type: 'punc' },
      ],
    },
    {
      n: 5,
      tokens: [
        { text: '  testing', type: 'var' },
        { text: ': [', type: 'punc' },
        { text: '"Manual QA"', type: 'str' },
        { text: ', ', type: 'punc' },
        { text: '"API Testing"', type: 'str' },
        { text: '],', type: 'punc' },
      ],
    },
    {
      n: 6,
      tokens: [
        { text: '  location', type: 'var' },
        { text: ': ', type: 'punc' },
        { text: '"Alexandria, EG"', type: 'str' },
        { text: ',', type: 'punc' },
      ],
    },
    {
      n: 7,
      tokens: [
        { text: '  focus', type: 'fn' },
        { text: '(): ', type: 'punc' },
        { text: '"clean UI & zero-bug releases"', type: 'str' },
      ],
    },
    {
      n: 8,
      tokens: [{ text: '}', type: 'punc' }],
    },
    {
      n: 10,
      tokens: [{ text: '// always shipping.', type: 'com' }],
    },
  ];

  visibleCount = signal(0);
  showCursor = signal(false);

  private timeoutIds: ReturnType<typeof setTimeout>[] = [];

  ngOnInit(): void {
    const startId = setTimeout(() => this.typeLine(0), 700);
    this.timeoutIds.push(startId);
  }

  ngOnDestroy(): void {
    this.timeoutIds.forEach(id => clearTimeout(id));
  }

  private typeLine(index: number): void {
    if (index >= this.codeLines.length) {
      this.showCursor.set(true);
      return;
    }
    this.visibleCount.set(index + 1);
    const id = setTimeout(() => this.typeLine(index + 1), 180);
    this.timeoutIds.push(id);
  }
}