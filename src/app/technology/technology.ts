import { Component, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AnimationService } from '../animations';

/**
 * Technology component - displays tech stack with icons
 */
@Component({
  selector: 'app-technology',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './technology.html',
  styleUrls: ['./technology.scss']
})
export class Technology implements AfterViewInit {

  constructor(private animationService: AnimationService) {}

  ngAfterViewInit() {
    // Initialize title reveal animation
    setTimeout(() => {
      this.animationService.titleRevealAnimation();
    }, 0);
  }
}
