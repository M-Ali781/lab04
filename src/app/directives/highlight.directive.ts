import { Directive, ElementRef, Input, OnInit } from '@angular/core';

@Directive({
  selector: '[appHighlight]',
  standalone: true
})
export class HighlightDirective implements OnInit {
  @Input() appHighlight = '';

  private readonly colors: Record<string, string> = {
    yellow: '#fff3cd',
    green: '#d4edda',
    red: '#f8d7da'
  };

  constructor(private el: ElementRef<HTMLElement>) {}

  ngOnInit(): void {
    this.el.nativeElement.style.backgroundColor = this.colors[this.appHighlight] ?? 'transparent';
  }
}
