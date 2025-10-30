import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

/**
 * Navbar component - responsive navigation header
 * Desktop: horizontal menu
 * Mobile: hamburger menu
 */
@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './navbar.html',
  styleUrls: ['./navbar.scss']
})
export class Navbar {
  // Hamburger menu toggle state
  isHamburgerOpen = false;

  // Toggle mobile menu open/close
  handleClick() {
    this.isHamburgerOpen = !this.isHamburgerOpen;
  }
}
