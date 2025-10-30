import { Component, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AnimationService } from '../animations';

/**
 * Home component - landing page with introduction and profile
 */
@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.html',
  styleUrls: ['./home.scss']
})
export class Home implements AfterViewInit {

  constructor(private animationService: AnimationService) {}

  ngAfterViewInit() {
    // Initialize reveal animations after DOM is ready
    setTimeout(() => {
      this.animationService.titleRevealAnimation();
      this.animationService.sidewaysRevealAnimation();
    }, 0);
  }
}
