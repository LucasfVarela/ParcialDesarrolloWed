import { Component,signal } from '@angular/core';
import { PhotoListComponent } from './components/photo-list/photo-list';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [PhotoListComponent],
  template: '<app-photo-list></app-photo-list>',
  styles: [`
    :host {
      display: block;
      min-height: 100vh;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    }
  `]
})
export class App {
  protected readonly title = signal('2doParcial-Angular');
}
