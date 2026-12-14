import { ViewportScroller } from '@angular/common';
import { afterNextRender, inject } from '@angular/core';
import { Router } from '@angular/router';

export function openAtTop(): void {
  const scroller = inject(ViewportScroller);
  const backOrForward = inject(Router).currentNavigation()?.trigger === 'popstate';
  afterNextRender(() => {
    if (!backOrForward) scroller.scrollToPosition([0, 0]);
  });
}
