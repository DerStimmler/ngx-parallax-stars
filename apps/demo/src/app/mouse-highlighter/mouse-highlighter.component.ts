import { Component, signal } from '@angular/core';

@Component({
  selector: 'ngx-parallax-stars-mouse-highlighter',
  template: '',
  styleUrl: './mouse-highlighter.component.scss',
  host: {
    '(body:mousemove)': 'position.set($event)',
    '[style.left.px]': 'position()?.x',
    '[style.top.px]': 'position()?.y'
  }
})
export class MouseHighlighterComponent {
  protected position = signal<{ x: number; y: number } | undefined>(undefined);
}
