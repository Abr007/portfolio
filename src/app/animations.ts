import { Injectable } from '@angular/core';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const isBrowser = () => typeof window !== 'undefined' && typeof document !== 'undefined';

export function titleRevealAnimation(): void {
  if (!isBrowser()) return;
  try {
    gsap.registerPlugin(ScrollTrigger);
    setTimeout(() => {
      const elements = document.querySelectorAll('.revealUp');
      elements.forEach((el) => {
        const elem = el as HTMLElement;
        ScrollTrigger.create({
          trigger: elem,
          start: 'top 80%',
          end: 'bottom 20%',
          markers: false,
          onEnter: () => {
            gsap.fromTo(
              elem,
              { y: 100, autoAlpha: 0 },
              { y: 0, autoAlpha: 1, duration: 1.25, ease: 'back', overwrite: 'auto' }
            );
          },
          onLeave: () => gsap.to(elem, { autoAlpha: 0, overwrite: 'auto' }),
          onEnterBack: () => {
            gsap.fromTo(
              elem,
              { y: 100, autoAlpha: 0 },
              { y: 0, autoAlpha: 1, duration: 1.25, ease: 'back', overwrite: 'auto' }
            );
          },
          onLeaveBack: () => gsap.to(elem, { autoAlpha: 0, overwrite: 'auto' })
        });
      });
    }, 50);
  } catch (err) {
    // keep runtime stable on SSR / missing DOM
    // eslint-disable-next-line no-console
    console.warn('titleRevealAnimation error', err);
  }
}

export function sidewaysRevealAnimation(): void {
  if (!isBrowser()) return;
  try {
    gsap.registerPlugin(ScrollTrigger);
    setTimeout(() => {
      const elements = document.querySelectorAll('.revealSide');
      elements.forEach((el) => {
        const elem = el as HTMLElement;
        ScrollTrigger.create({
          trigger: elem,
          start: 'top 80%',
          end: 'bottom 20%',
          markers: false,
          onEnter: () => {
            gsap.fromTo(
              elem,
              { x: 100, autoAlpha: 0 },
              { x: 0, autoAlpha: 1, duration: 1.25, ease: 'back', overwrite: 'auto' }
            );
          },
          onLeave: () => gsap.to(elem, { autoAlpha: 0, overwrite: 'auto' }),
          onEnterBack: () => {
            gsap.fromTo(
              elem,
              { x: -100, autoAlpha: 0 },
              { x: 0, autoAlpha: 1, duration: 1.25, ease: 'back', overwrite: 'auto' }
            );
          },
          onLeaveBack: () => gsap.to(elem, { autoAlpha: 0, overwrite: 'auto' })
        });
      });
    }, 50);
  } catch (err) {
    // eslint-disable-next-line no-console
    console.warn('sidewaysRevealAnimation error', err);
  }
}

@Injectable({ providedIn: 'root' })
export class AnimationService {
  // keep service for DI-based usage from components
  titleRevealAnimation(): void {
    titleRevealAnimation();
  }
  sidewaysRevealAnimation(): void {
    sidewaysRevealAnimation();
  }
}