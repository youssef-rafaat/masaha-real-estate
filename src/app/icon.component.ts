import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-icon',
  standalone: true,
  template: `<svg [attr.width]="size" [attr.height]="size" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    [attr.stroke-width]="weight" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    @switch (name) {
      @case ('bed') { <path d="M2 17v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5"/><path d="M2 17h20"/><path d="M6 10V8a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v2"/> }
      @case ('bath') { <path d="M4 12h16v3a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4z"/><path d="M6 12V6a2 2 0 0 1 4 0"/><path d="M7 19v2M17 19v2"/> }
      @case ('area') { <path d="M3 3h18v18H3z"/><path d="M3 9h6V3M21 15h-6v6"/> }
      @case ('pin') { <path d="M12 21s7-5.4 7-11a7 7 0 1 0-14 0c0 5.6 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/> }
      @case ('search') { <circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/> }
      @case ('heart') { <path d="M12 20s-7-4.4-7-9.4A4 4 0 0 1 12 7a4 4 0 0 1 7 3.6c0 5-7 9.4-7 9.4z"/> }
      @case ('heart-fill') { <path d="M12 20s-7-4.4-7-9.4A4 4 0 0 1 12 7a4 4 0 0 1 7 3.6c0 5-7 9.4-7 9.4z" fill="currentColor"/> }
      @case ('sun') { <circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5 19 19M19 5l-1.5 1.5M6.5 17.5 5 19"/> }
      @case ('moon') { <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"/> }
      @case ('close') { <path d="M6 6l12 12M18 6 6 18"/> }
      @case ('check') { <path d="m4 12 5 5L20 6"/> }
      @case ('phone') { <path d="M6 3h3l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v3a2 2 0 0 1-2.2 2A17 17 0 0 1 4 5.2 2 2 0 0 1 6 3z"/> }
      @case ('whatsapp') { <path d="M21 12a9 9 0 0 1-13.4 7.8L3 21l1.3-4.5A9 9 0 1 1 21 12z"/><path d="M8.5 9.5c0 3 2.5 5.5 5.5 5.5.6 0 1-.5 1-1l-1.3-.7-1 .6a4.6 4.6 0 0 1-2.6-2.6l.6-1L9.9 8.5c-.5 0-1 .4-1 1z"/> }
      @case ('arrow') { <path d="M19 12H5"/><path d="m11 6-6 6 6 6"/> }
      @case ('arrow-l') { <path d="M5 12h14"/><path d="m13 6 6 6-6 6"/> }
      @case ('sliders') { <path d="M4 7h10M18 7h2M4 17h4M12 17h8"/><circle cx="16" cy="7" r="2"/><circle cx="10" cy="17" r="2"/> }
      @case ('building') { <path d="M4 21V6a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v15"/><path d="M14 10h4a2 2 0 0 1 2 2v9"/><path d="M8 8h2M8 12h2M8 16h2M17 14h1M17 18h1"/><path d="M2 21h20"/> }
      @case ('calendar') { <path d="M4 6h16v14H4z"/><path d="M4 10h16M8 3v4M16 3v4"/> }
      @case ('plus') { <path d="M12 5v14M5 12h14"/> }
      @case ('shield') { <path d="M12 3l7 3v6c0 4-3 7-7 9-4-2-7-5-7-9V6z"/><path d="m9 12 2 2 4-4"/> }
      @case ('key') { <circle cx="8" cy="8" r="4"/><path d="m11 11 9 9M17 17l2-2M14 14l2-2"/> }
      @case ('trend') { <path d="M3 17l6-6 4 4 7-7"/><path d="M14 8h6v6"/> }
      @case ('doc') { <path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 13h6M9 17h4"/> }
      @case ('star') { <path d="m12 3 2.7 5.6 6.3.9-4.5 4.4 1 6.1-5.5-2.9-5.5 2.9 1-6.1L3 9.5l6.3-.9z"/> }
      @default { <circle cx="12" cy="12" r="9"/> }
    }
  </svg>`,
  styles: [':host{display:inline-flex;align-items:center;justify-content:center}']
})
export class IconComponent {
  @Input() name = 'pin';
  @Input() size: number | string = 18;
  @Input() weight: number | string = 1.6;
}
