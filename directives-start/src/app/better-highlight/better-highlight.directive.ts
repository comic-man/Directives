import { Directive, HostBinding, HostListener, Input } from '@angular/core';

@Directive({
  selector: '[appBetterHighlight]'
})
export class BetterHighlightDirective {
  @Input() defaultColor = 'transparent';
  @Input('appBetterHighlight') highlightColor = 'blue';

  private hovered = false;

  @HostBinding('style.backgroundColor')
  get backgroundColor(): string {
    return this.hovered ? this.highlightColor : this.defaultColor;
  }

  @HostListener('mouseenter')
  highlight(): void {
    this.hovered = true;
  }

  @HostListener('mouseleave')
  restore(): void {
    this.hovered = false;
  }
}
