import { Component, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AnimationService } from '../animations';

/**
 * About component - displays "Who Am I" section with flip card effect
 * Card flips on hover to reveal detailed description
 */
@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './about.html',
  styleUrls: ['./about.scss']
})
export class About implements AfterViewInit {

  constructor(private animationService: AnimationService) {}

  ngAfterViewInit() {
    // Initialize reveal animations after DOM is ready
    setTimeout(() => {
      this.animationService.titleRevealAnimation();
    }, 0);
  }
}
