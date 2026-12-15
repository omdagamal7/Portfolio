import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Loader } from "../components/loader/loader";
import { Navbar } from "../components/navbar/navbar";
import { Hero } from "../components/hero/hero";
import { About } from "../components/about/about";
import { SkillsComponent } from "../components/skills/skills";
import { Projects } from "../components/projects/projects";
import { Certificates } from "../components/certificates/certificates";
import { Footer } from "../components/footer/footer";

@Component({
  selector: 'app-root',
  imports: [Navbar, Hero, About, SkillsComponent, Projects, Certificates, Footer, Loader],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('Portfolio');
}
