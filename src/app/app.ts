import { Component, signal, isDevMode } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Home } from './home/home';
import { About } from './about/about';
import { Experience } from "./experience/experience";
import { Footer } from "./footer/footer";
import { Navbar } from "./navbar/navbar";
import { Technology } from "./technology/technology";
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    RouterOutlet, 
    Home, 
    About, 
    Experience, 
    Footer, 
    Navbar, 
    Technology
  ],
  templateUrl: './app.html',
  styleUrls: ['./app.scss']  // Note: changed from styleUrl to styleUrls
})
export class App {
  protected readonly title = signal('portfolio');
}
