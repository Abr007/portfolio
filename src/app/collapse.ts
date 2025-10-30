import { Component, Input, AfterViewInit, OnChanges, SimpleChanges, ViewChild, ElementRef } from '@angular/core';

@Component({
  selector: 'app-collapse',
  standalone: true,
  template: `
    <div class="collapseSection" [style.overflow]="'hidden'" style="transition: max-height 300ms ease">
      <div #contentWrapper [style.maxHeight]="isOpen ? childHeight : '0px'">
        <div #content>
          <ng-content></ng-content>
        </div>
      </div>
    </div>
  `,
  styles: [`
    :host { display: block; }
    .collapseSection > div { will-change: max-height; }
  `]
})
export class Collapse implements AfterViewInit, OnChanges {
  @Input() isOpen = false;
  childHeight = '0px';

  @ViewChild('content', { static: false }) content!: ElementRef<HTMLElement>;

  ngAfterViewInit() {
    // measure once view is ready
    this.updateHeight();
  }

  ngOnChanges(changes: SimpleChanges) {
    // re-measure when inputs change (e.g., content rendered later or isOpen toggled)
    if (this.content && (changes['isOpen'] || changes['...'])) {
      this.updateHeight();
    }
  }

  private updateHeight() {
    const el = this.content?.nativeElement;
    if (!el) return;
    const childHeightRaw = el.clientHeight || el.scrollHeight || 0;
    this.childHeight = `${childHeightRaw}px`;
  }
}