import { ViewportScroller } from '@angular/common';
import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Navigation, Router } from '@angular/router';

import { openAtTop } from './open-at-top';

@Component({ template: '' })
class Page {
  constructor() {
    openAtTop();
  }
}

describe('openAtTop', () => {
  const open = (trigger?: Navigation['trigger']) => {
    TestBed.configureTestingModule({
      providers: [
        {
          provide: Router,
          useValue: { currentNavigation: signal(trigger ? { trigger } : null) },
        },
      ],
    });
    const scrollToPosition = vi.spyOn(TestBed.inject(ViewportScroller), 'scrollToPosition');
    TestBed.createComponent(Page).detectChanges();
    return scrollToPosition;
  };

  it('scrolls a page opened from a link or the address bar to the top', () => {
    expect(open('imperative')).toHaveBeenCalledExactlyOnceWith([0, 0]);
  });

  it('scrolls to the top when the page is created outside a navigation', () => {
    expect(open()).toHaveBeenCalledExactlyOnceWith([0, 0]);
  });

  it('leaves the scroll position to the browser on back and forward', () => {
    expect(open('popstate')).not.toHaveBeenCalled();
  });
});
