import { ViewportScroller } from '@angular/common';
import {
  afterRenderEffect,
  ChangeDetectionStrategy,
  Component,
  inject,
  input,
} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router } from '@angular/router';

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

  private readonly fragment = toSignal(inject(ActivatedRoute).fragment);
  private readonly scroller = inject(ViewportScroller);

  private readonly backOrForward = inject(Router).currentNavigation()?.trigger === 'popstate';

  constructor() {
    afterRenderEffect(() => {
      const fragment = this.fragment();
      if (fragment) {
        this.scroller.scrollToAnchor(fragment);
      } else if (!this.backOrForward) {
        this.scroller.scrollToPosition([0, 0]);
      }
    });
  }
}
