import { Component, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Collapse } from '../collapse';
import { AnimationService } from '../animations';

/**
 * Experience component - displays professional work history
 * Shows expandable/collapsible project details for each company
 */
@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [CommonModule, Collapse],
  templateUrl: './experience.html',
  styleUrls: ['./experience.scss'],
})
export class Experience implements AfterViewInit {
  // Toggle states for each project section
  projectItem1 = false;
  projectItem2 = false;
  projectItem3 = false;
  projectItem4 = false;
  projectItem5 = false;
  projectItem6 = false;

  constructor(private animationService: AnimationService) {}

  ngAfterViewInit() {
    // Initialize animations after DOM is ready
    setTimeout(() => {
      this.animationService.titleRevealAnimation();
      this.animationService.sidewaysRevealAnimation();
    }, 0);
  }

  // Toggle project item expansion by key
  toggle(key: number) {
    switch (key) {
      case 1:
        this.projectItem1 = !this.projectItem1;
        break;
      case 2:
        this.projectItem2 = !this.projectItem2;
        break;
      case 3:
        this.projectItem3 = !this.projectItem3;
        break;
      case 4:
        this.projectItem4 = !this.projectItem4;
        break;
      case 5:
        this.projectItem5 = !this.projectItem5;
        break;
      case 6:
        this.projectItem6 = !this.projectItem6;
        break;
      default:
        break;
    }
  }
}

