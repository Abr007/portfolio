import { Component, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AnimationService } from '../animations';

/**
 * Footer component - displays contact information and social media links
 */
@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './footer.html',
  styleUrls: ['./footer.scss']
})
export class Footer implements AfterViewInit {
  
  constructor(private animationService: AnimationService) {}

  ngAfterViewInit() {
    // Initialize reveal animations after view is ready
    setTimeout(() => {
      this.animationService.titleRevealAnimation();
    }, 0);
  }
}
