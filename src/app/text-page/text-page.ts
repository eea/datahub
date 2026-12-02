import { ChangeDetectionStrategy, Component, input } from '@angular/core';

import { Footer } from '../footer/footer';
import { Header } from '../header/header';

@Component({
  selector: 'app-text-page',
  imports: [Footer, Header],
  templateUrl: './text-page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TextPage {
  readonly heading = input.required<string>();
}
